/**
 * RailRadar API client and response mappers.
 * API docs: https://railradar.in/docs
 *
 * Configuration (Cloudflare Pages -> Settings -> Variables and Secrets):
 *   RAILRADAR_API_KEY   (Secret, required)  Your RailRadar API key.
 *   RAILRADAR_API_BASE  (optional)          Defaults to https://api.railradar.in/v1
 *
 * The key is read from the server-side `env` object only and is sent to RailRadar in the
 * Authorization header. It is never included in any response sent to the browser.
 */

export const DEFAULT_BASE = "https://api.railradar.in/v1";
const TIMEOUT_MS = 8000;

/** Edge-cache lifetimes in seconds (protects your RailRadar request quota). */
export const TTL = {
  LIVE: 60,            // live position/delay
  SCHEDULE: 6 * 3600,  // static timetable
  LOOKUP: 6 * 3600     // all active train numbers -> names
};

export function isConfigured(env) {
  return Boolean(env && typeof env.RAILRADAR_API_KEY === "string" && env.RAILRADAR_API_KEY.trim());
}

function baseUrl(env) {
  const custom = env && typeof env.RAILRADAR_API_BASE === "string" ? env.RAILRADAR_API_BASE.trim() : "";
  return (custom || DEFAULT_BASE).replace(/\/+$/, "");
}

/* ----------------------------- best-effort edge cache ----------------------------- */

async function cacheLookup(url) {
  try {
    if (typeof caches === "undefined" || !caches.default) return null;
    const hit = await caches.default.match(new Request(url));
    return hit ? await hit.json() : null;
  } catch (_) {
    return null;
  }
}

async function cacheStore(url, payload, ttl) {
  try {
    if (typeof caches === "undefined" || !caches.default) return;
    await caches.default.put(
      new Request(url),
      new Response(JSON.stringify(payload), {
        headers: { "content-type": "application/json", "cache-control": `public, max-age=${ttl}` }
      })
    );
  } catch (_) {
    // Caching is optional; ignore failures.
  }
}

/* --------------------------------- upstream fetch --------------------------------- */

/**
 * GET {base}{path} with the API key from env.RAILRADAR_API_KEY.
 * Resolves with { status, body, cached } for ANY HTTP status (so callers can map errors);
 * rejects only on network failure or timeout.
 */
export async function railradarGet(env, path, { ttl = 0 } = {}) {
  const url = `${baseUrl(env)}${path}`;

  if (ttl > 0) {
    const hit = await cacheLookup(url);
    if (hit && typeof hit.status === "number") {
      return { status: hit.status, body: hit.body, cached: true };
    }
  }

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  let status;
  let body = null;
  try {
    const res = await fetch(url, {
      headers: {
        accept: "application/json",
        authorization: `Bearer ${env.RAILRADAR_API_KEY.trim()}`
      },
      signal: ctrl.signal
    });
    status = res.status;
    try { body = await res.json(); } catch (_) { body = null; }
  } finally {
    clearTimeout(timer);
  }

  if (ttl > 0) {
    if (status === 200) await cacheStore(url, { status, body }, ttl);
    // Definitive "no" answers are cached briefly so repeated bad lookups don't burn quota.
    else if (status === 404 || status === 422) await cacheStore(url, { status, body }, Math.min(ttl, 60));
  }
  return { status, body, cached: false };
}

/* ----------------------------------- train lookup ----------------------------------- */

let lookupMemo = { at: 0, map: null };

export function _resetMemo() {
  lookupMemo = { at: 0, map: null };
}

/** Returns { "12919": "Malwa Express", ... } for every active train (cached for hours). */
export async function loadTrainLookup(env) {
  const now = Date.now();
  if (lookupMemo.map && now - lookupMemo.at < TTL.LOOKUP * 1000) return lookupMemo.map;
  const res = await railradarGet(env, "/lookup/trains", { ttl: TTL.LOOKUP });
  const map = res.body && res.body.data;
  if (res.status !== 200 || !map || typeof map !== "object" || Array.isArray(map)) {
    const err = new Error(`RailRadar lookup returned HTTP ${res.status}`);
    err.upstreamStatus = res.status;
    throw err;
  }
  lookupMemo = { at: now, map };
  return map;
}

export function searchLookup(map, query, limit = 20) {
  const needle = String(query || "").trim().toLowerCase();
  if (!needle) return [];
  const exact = [];
  const prefix = [];
  const named = [];
  for (const number of Object.keys(map)) {
    const name = String(map[number] == null ? "" : map[number]);
    if (number.toLowerCase() === needle) exact.push({ id: number, name });
    else if (number.toLowerCase().startsWith(needle)) prefix.push({ id: number, name });
    else if (name.toLowerCase().includes(needle)) named.push({ id: number, name });
  }
  return exact.concat(prefix, named).slice(0, limit);
}

/* ------------------------------------ mappers ------------------------------------ */

const str = (v, max = 200) => (typeof v === "string" && v ? v.slice(0, max) : null);
const num = (v) => (typeof v === "number" && Number.isFinite(v) ? v : null);
const iso = (v) => (typeof v === "string" && !Number.isNaN(Date.parse(v)) ? v : null);

export function unavailable(error, message) {
  return { status: "DATA UNAVAILABLE", source: "railradar", last_updated: null, error, message };
}

/** Human-safe description of an upstream failure. Never echoes provider text or secrets. */
export function describeFailure(status, id) {
  if (status === 404) return { error: "TRAIN_NOT_FOUND", message: `Train ${id} was not found.` };
  if (status === 422) {
    return { error: "TRAIN_NOT_RUNNING", message: "This train is not running right now, so there is no live position." };
  }
  if (status === 429) return { error: "LIVE_RATE_LIMITED", message: "Live data limit reached. Please try again later." };
  if (status === 401 || status === 403) return { error: "LIVE_NOT_AUTHORISED", message: "Live tracking is temporarily unavailable." };
  if (status === 400) return { error: "LIVE_BAD_REQUEST", message: "That train number could not be looked up." };
  return { error: "LIVE_PROVIDER_UNAVAILABLE", message: "Live data is temporarily unavailable. Please try again shortly." };
}

/**
 * Maps RailRadar GET /trains/{number}/live to the app's status contract.
 * `status` follows the app's trust labels: LIVE only when the provider says isLive=true AND
 * supplies a valid update timestamp.
 */
export function mapLiveStatus(id, body) {
  const d = body && body.data && typeof body.data === "object" ? body.data : null;
  if (!d) return unavailable("LIVE_BAD_RESPONSE", "Live data was not in the expected format.");

  const train = d.train && typeof d.train === "object" ? d.train : {};
  const lastUpdated = iso(d.lastUpdatedAt);
  const runStatus = str(d.status, 40);
  const isLive = d.isLive === true;

  let status;
  if (runStatus === "not-started" || runStatus === "cancelled") status = "SCHEDULED";
  else if (!lastUpdated) status = isLive ? "DATA UNAVAILABLE" : "SCHEDULED";
  else status = isLive ? "LIVE" : "LAST UPDATED";

  const rawRoute = Array.isArray(d.route) ? d.route.slice(0, 500) : [];
  const nameByCode = {};
  const stops = rawRoute
    .filter((r) => r && typeof r === "object" && (r.stationName || r.stationCode))
    .map((r) => {
      if (r.stationCode && r.stationName) nameByCode[r.stationCode] = String(r.stationName);
      return {
        seq: num(r.sequence),
        code: str(r.stationCode, 20),
        name: str(r.stationName) || str(r.stationCode, 20),
        is_halt: r.isHalt !== false,
        state: str(r.status, 30),
        scheduled_arrival: iso(r.scheduledArrival),
        actual_arrival: iso(r.actualArrival),
        scheduled_departure: iso(r.scheduledDeparture),
        actual_departure: iso(r.actualDeparture),
        delay_arrival: num(r.delayArrival),
        delay_departure: num(r.delayDeparture),
        day: num(r.arrivalDay) || num(r.departureDay),
        platform: str(r.platform, 10)
      };
    });

  const cl = d.currentLocation && typeof d.currentLocation === "object" ? d.currentLocation : null;
  const prev = d.previousHalt && typeof d.previousHalt === "object" ? d.previousHalt : null;
  const next = d.nextHalt && typeof d.nextHalt === "object" ? d.nextHalt : null;

  const locCode = cl ? str(cl.stationCode, 20) : null;
  const locName = cl ? (str(cl.stationName) || (locCode && nameByCode[locCode]) || null) : null;

  const exceptions = (Array.isArray(d.exceptions) ? d.exceptions : [])
    .filter((e) => e && typeof e === "object")
    .slice(0, 5)
    .map((e) => ({ type: str(e.type, 40), message: str(e.message, 240) }))
    .filter((e) => e.type || e.message);

  return {
    status,
    source: "railradar",
    last_updated: lastUpdated,
    run_status: runStatus,
    is_live: isLive,
    tracking_mode: str(d.trackingMode, 40),
    delay_min: num(d.delayMinutes),
    train_name: str(d.trainName) || str(train.name),
    from: train.source && typeof train.source === "object" ? str(train.source.name) : null,
    to: train.destination && typeof train.destination === "object" ? str(train.destination.name) : null,
    start_date: str(d.startDate, 12),
    last_station: locName || (prev ? str(prev.stationName) : null),
    next_station: next ? str(next.stationName) : null,
    current_location: cl
      ? {
          code: locCode,
          name: locName,
          state: str(cl.status, 30),
          speed_kmph: num(cl.speedKmh),
          is_actual_position: typeof cl.isActualPosition === "boolean" ? cl.isActualPosition : null
        }
      : null,
    exceptions,
    stops
  };
}

/** Maps RailRadar GET /trains/{number} (timetable) to the app's route contract. */
export function mapRoute(id, body) {
  const d = body && body.data && typeof body.data === "object" ? body.data : {};
  const train = d.train && typeof d.train === "object" ? d.train : {};
  const route = Array.isArray(d.route) ? d.route.slice(0, 500) : [];

  return {
    id: str(train.number, 20) || String(id),
    name: str(train.name) || `Train ${id}`,
    from: train.source && typeof train.source === "object" ? str(train.source.name) || "" : "",
    to: train.destination && typeof train.destination === "object" ? str(train.destination.name) || "" : "",
    type: str(train.type, 60),
    run_days: Array.isArray(train.runDays) ? train.runDays.filter((x) => typeof x === "string").slice(0, 7) : null,
    source: "railradar",
    stops: route
      .filter((r) => r && typeof r === "object")
      .map((r) => {
        const st = r.station && typeof r.station === "object" ? r.station : {};
        return {
          code: str(st.code, 20),
          name: str(st.name) || str(st.code, 20),
          scheduled: str(r.arrival, 8) || str(r.departure, 8),
          arrival: str(r.arrival, 8),
          departure: str(r.departure, 8),
          day: num(r.arrivalDay) || num(r.departureDay),
          platform: str(r.platform, 10)
        };
      })
      .filter((s) => s.name)
  };
}
