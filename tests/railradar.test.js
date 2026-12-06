import test, { beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import { onRequestGet as health } from "../public/api/health.js";
import { onRequestGet as search } from "../public/api/search.js";
import { onRequestGet as route } from "../public/api/train/[id]/route.js";
import { onRequestGet as status } from "../public/api/train/[id]/status.js";
import { _resetMemo } from "../public/_lib/railradar.js";

const KEY = "rr_live_test_SECRET_123";
const env = { RAILRADAR_API_KEY: KEY };

const LIVE_BODY = {
  success: true,
  data: {
    trainNumber: "12919", trainName: "Malwa SF Express", startDate: "2026-11-02",
    lastUpdatedAt: "2026-11-02T14:01:51+05:30", status: "running", isLive: true,
    trackingMode: "real-time", delayMinutes: 4,
    train: { number: "12919", name: "Malwa SF Express", source: { code: "DADN", name: "Dr. Ambedkar Nagar" }, destination: { code: "SVDK", name: "Shri Mata Vaishno Devi Katra" } },
    previousHalt: { stationCode: "DWX", stationName: "Dewas", sequence: 13 },
    nextHalt: { stationCode: "MKC", stationName: "Maksi Jn", sequence: 24 },
    currentLocation: { stationCode: "UJN", stationName: "Ujjain Jn", status: "at-station", speedKmh: 0, isActualPosition: true },
    route: [
      { sequence: 1, stationCode: "DADN", stationName: "Dr. Ambedkar Nagar", isHalt: true, status: "departed",
        scheduledDeparture: "2026-11-02T11:50:00+05:30", actualDeparture: "2026-11-02T11:57:54+05:30", delayDeparture: 8, departureDay: 1, platform: "1" },
      { sequence: 19, stationCode: "UJN", stationName: "Ujjain Jn", isHalt: true, status: "departed",
        scheduledArrival: "2026-11-02T13:50:00+05:30", actualArrival: "2026-11-02T13:54:00+05:30", delayArrival: 4, arrivalDay: 1 }
    ],
    exceptions: []
  },
  meta: { traceId: "t", timestamp: "2026-11-02T14:02:28+05:30", executionTime: 21, source: "hybrid" }
};

const SCHEDULE_BODY = {
  success: true,
  data: {
    train: { number: "12919", name: "Malwa SF Express", source: { code: "DADN", name: "Dr. Ambedkar Nagar" }, destination: { code: "SVDK", name: "Katra" }, runDays: ["mon", "tue"] },
    route: [
      { sequence: 1, station: { code: "DADN", name: "Dr. Ambedkar Nagar" }, departure: "11:50", departureDay: 1, platform: "3" },
      { sequence: 7, station: { code: "INDB", name: "Indore Jn" }, arrival: "12:05", arrivalDay: 1, departure: "12:15", departureDay: 1 }
    ]
  }
};

const realFetch = globalThis.fetch;
let calls;

function stubFetch(handler) {
  calls = [];
  globalThis.fetch = async (url, init = {}) => {
    calls.push({ url: String(url), init });
    const { status: code = 200, body = {} } = handler(String(url), init);
    return new Response(JSON.stringify(body), { status: code, headers: { "content-type": "application/json" } });
  };
}

beforeEach(() => _resetMemo());
afterEach(() => { globalThis.fetch = realFetch; });

test("health reports provider configured without exposing the key", async () => {
  const response = await health({ env });
  const text = await response.text();
  const data = JSON.parse(text);
  assert.equal(data.data_mode, "PROVIDER_CONFIGURED");
  assert.equal(data.provider, "railradar");
  assert.ok(!text.includes(KEY));
});

test("status calls RailRadar /live with the Bearer key read from env", async () => {
  stubFetch(() => ({ body: LIVE_BODY }));
  const response = await status({ params: { id: "12919" }, env });
  const data = await response.json();

  assert.equal(calls.length, 1);
  assert.ok(calls[0].url.startsWith("https://api.railradar.in/v1/trains/12919/live"));
  assert.equal(calls[0].init.headers.authorization, `Bearer ${KEY}`);

  assert.equal(data.status, "LIVE");
  assert.equal(data.source, "railradar");
  assert.equal(data.last_updated, "2026-11-02T14:01:51+05:30");
  assert.equal(data.delay_min, 4);
  assert.equal(data.last_station, "Ujjain Jn");
  assert.equal(data.next_station, "Maksi Jn");
  assert.equal(data.train_name, "Malwa SF Express");
  assert.equal(data.stops.length, 2);
  assert.equal(data.stops[0].actual_departure, "2026-11-02T11:57:54+05:30");
});

test("RAILRADAR_API_BASE overrides the default base URL", async () => {
  stubFetch(() => ({ body: LIVE_BODY }));
  await status({ params: { id: "12919" }, env: { ...env, RAILRADAR_API_BASE: "http://127.0.0.1:9999/v1/" } });
  assert.ok(calls[0].url.startsWith("http://127.0.0.1:9999/v1/trains/12919/live"));
});

test("the API key never appears in any response body", async () => {
  stubFetch(() => ({ body: LIVE_BODY }));
  const bodies = [
    await (await status({ params: { id: "12919" }, env })).text(),
    await (await route({ params: { id: "12919" }, env })).text()
  ];
  stubFetch(() => ({ status: 401, body: { success: false, error: { code: "UNAUTHORIZED", message: `Invalid API Key ${KEY}` } } }));
  bodies.push(await (await status({ params: { id: "12919" }, env })).text());
  for (const body of bodies) assert.ok(!body.includes(KEY));
});

test("a non-live provider report is never labelled LIVE", async () => {
  stubFetch(() => ({ body: { success: true, data: { ...LIVE_BODY.data, isLive: false } } }));
  const data = await (await status({ params: { id: "12919" }, env })).json();
  assert.equal(data.status, "LAST UPDATED");

  stubFetch(() => ({ body: { success: true, data: { ...LIVE_BODY.data, lastUpdatedAt: undefined } } }));
  const noStamp = await (await status({ params: { id: "12919" }, env })).json();
  assert.equal(noStamp.status, "DATA UNAVAILABLE");

  stubFetch(() => ({ body: { success: true, data: { ...LIVE_BODY.data, status: "not-started", isLive: false } } }));
  const notStarted = await (await status({ params: { id: "12919" }, env })).json();
  assert.equal(notStarted.status, "SCHEDULED");
});

test("provider errors become DATA UNAVAILABLE with a safe message", async () => {
  const cases = [
    [401, "LIVE_NOT_AUTHORISED"],
    [404, "TRAIN_NOT_FOUND"],
    [422, "TRAIN_NOT_RUNNING"],
    [429, "LIVE_RATE_LIMITED"],
    [503, "LIVE_PROVIDER_UNAVAILABLE"]
  ];
  for (const [code, expected] of cases) {
    stubFetch(() => ({ status: code, body: { success: false, error: { code: "X", message: "provider detail" } } }));
    const response = await status({ params: { id: "12919" }, env });
    const data = await response.json();
    assert.equal(response.status, 200);
    assert.equal(data.status, "DATA UNAVAILABLE");
    assert.equal(data.error, expected);
    assert.ok(!data.message.includes("provider detail"));
  }
});

test("network failure becomes DATA UNAVAILABLE", async () => {
  globalThis.fetch = async () => { throw new TypeError("network down"); };
  const data = await (await status({ params: { id: "12919" }, env })).json();
  assert.equal(data.status, "DATA UNAVAILABLE");
  assert.equal(data.error, "LIVE_PROVIDER_UNAVAILABLE");
});

test("route maps the RailRadar timetable", async () => {
  stubFetch(() => ({ body: SCHEDULE_BODY }));
  const data = await (await route({ params: { id: "12919" }, env })).json();
  assert.ok(calls[0].url.startsWith("https://api.railradar.in/v1/trains/12919?haltsOnly=true"));
  assert.equal(data.name, "Malwa SF Express");
  assert.equal(data.from, "Dr. Ambedkar Nagar");
  assert.equal(data.stops.length, 2);
  assert.deepEqual(
    [data.stops[0].name, data.stops[0].scheduled, data.stops[1].scheduled],
    ["Dr. Ambedkar Nagar", "11:50", "12:05"]
  );
});

test("route returns 404 for an unknown train and 502 when the provider is down", async () => {
  stubFetch(() => ({ status: 404, body: { success: false, error: { code: "TRAIN_NOT_FOUND" } } }));
  assert.equal((await route({ params: { id: "99999" }, env })).status, 404);
  stubFetch(() => ({ status: 503, body: {} }));
  assert.equal((await route({ params: { id: "12919" }, env })).status, 502);
});

test("search uses the cached RailRadar train lookup and also lists metro stations", async () => {
  stubFetch(() => ({ body: { success: true, data: { "12919": "Malwa Express", "12920": "Malwa Express (Return)", "12002": "Bhopal Shatabdi" } } }));
  const url = "https://example.test/api/search?q=";
  const byName = await (await search({ request: new Request(url + "malwa"), env })).json();
  assert.equal(byName.data_mode, "PROVIDER");
  assert.deepEqual(byName.trains.map((t) => t.id), ["12919", "12920"]);

  const byNumber = await (await search({ request: new Request(url + "12919"), env })).json();
  assert.equal(byNumber.trains[0].id, "12919");
  assert.equal(calls.length, 1, "lookup list is fetched once and reused");

  const station = await (await search({ request: new Request(url + "Hauz"), env })).json();
  assert.ok(station.stations.includes("Hauz Khas"));
});

test("search falls back to the typed train number if the lookup list fails", async () => {
  stubFetch(() => ({ status: 429, body: {} }));
  const response = await search({ request: new Request("https://example.test/api/search?q=12919"), env });
  const data = await response.json();
  assert.equal(response.status, 200);
  assert.equal(data.trains[0].id, "12919");

  const named = await search({ request: new Request("https://example.test/api/search?q=malwa"), env });
  assert.equal(named.status, 502);
});

test("without RAILRADAR_API_KEY nothing calls RailRadar and the status is never LIVE", async () => {
  stubFetch(() => ({ body: LIVE_BODY }));
  const data = await (await status({ params: { id: "90001" }, env: {} })).json();
  assert.equal(data.status, "SCHEDULED");
  assert.equal(data.source, "demo-timetable");
  assert.equal(calls.length, 0);
});

test("a blank RAILRADAR_API_KEY counts as not configured", async () => {
  const response = await health({ env: { RAILRADAR_API_KEY: "   " } });
  assert.equal((await response.json()).data_mode, "DEMO");
});
