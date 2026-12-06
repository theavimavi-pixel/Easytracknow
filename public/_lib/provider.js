/**
 * Easy Track Now data provider adapter.
 *
 * With RAILRADAR_API_KEY set (Cloudflare Pages secret) train search, route and running status
 * come from the RailRadar API (see ./railradar.js). Without it, only clearly-labelled sample
 * timetable data is returned and the status is always SCHEDULED, never LIVE.
 */
import {
  isConfigured, railradarGet, loadTrainLookup, searchLookup,
  mapLiveStatus, mapRoute, describeFailure, unavailable, TTL
} from "./railradar.js";

const DEMO_TRAINS = {
  "90001": {
    id: "90001", name: "NCR Intercity Express", from: "New Delhi", to: "Jaipur",
    stops: [
      { name: "New Delhi", scheduled: "06:15" },
      { name: "Delhi Cantt", scheduled: "06:35" },
      { name: "Gurugram", scheduled: "06:55" },
      { name: "Rewari", scheduled: "07:30" },
      { name: "Jaipur", scheduled: "09:45" }
    ]
  },
  "90002": {
    id: "90002", name: "Taj Morning Express", from: "Hazrat Nizamuddin", to: "Agra Cantt",
    stops: [
      { name: "Hazrat Nizamuddin", scheduled: "06:55" },
      { name: "Faridabad", scheduled: "07:18" },
      { name: "Palwal", scheduled: "07:45" },
      { name: "Mathura Jn", scheduled: "08:40" },
      { name: "Agra Cantt", scheduled: "09:40" }
    ]
  }
};

// Operational Delhi-NCR Metro stations (DMRC, NMRC Aqua Line & Gurugram Rapid Metro — Dec 2026).
const METRO_STATIONS = [
  "Shaheed Sthal (New Bus Adda)",
  "Hindon River",
  "Arthala",
  "Mohan Nagar",
  "Shyam Park",
  "Major Mohit Sharma Rajendra Nagar",
  "Raj Bagh",
  "Shaheed Nagar",
  "Dilshad Garden",
  "Jhilmil",
  "Mansarovar Park",
  "Shahdara",
  "Welcome",
  "Seelampur",
  "Shastri Park",
  "Kashmere Gate",
  "Tis Hazari",
  "Pulbangash",
  "Pratap Nagar",
  "Shastri Nagar",
  "Inderlok",
  "Kanhaiya Nagar",
  "Keshav Puram",
  "Netaji Subhash Place",
  "Kohat Enclave",
  "Pitampura",
  "Rohini East",
  "Rohini West",
  "Rithala",
  "Samaypur Badli",
  "Rohini Sector 18, 19",
  "Haiderpur Badli Mor",
  "Jahangirpuri",
  "Adarsh Nagar",
  "Azadpur",
  "Model Town",
  "Guru Tegh Bahadur Nagar",
  "Vishwavidyalaya",
  "Vidhan Sabha",
  "Civil Lines",
  "Chandni Chowk",
  "Chawri Bazar",
  "New Delhi",
  "Rajiv Chowk",
  "Patel Chowk",
  "Central Secretariat",
  "Udyog Bhawan",
  "Lok Kalyan Marg",
  "Jor Bagh",
  "Dilli Haat INA",
  "AIIMS",
  "Green Park",
  "Hauz Khas",
  "Malviya Nagar",
  "Saket",
  "Qutab Minar",
  "Chhatarpur",
  "Sultanpur",
  "Ghitorni",
  "Arjan Garh",
  "Guru Dronacharya",
  "Sikanderpur",
  "MG Road",
  "IFFCO Chowk",
  "Millennium City Centre Gurugram",
  "Dwarka Sector 21",
  "Dwarka Sector 8",
  "Dwarka Sector 9",
  "Dwarka Sector 10",
  "Dwarka Sector 11",
  "Dwarka Sector 12",
  "Dwarka Sector 13",
  "Dwarka Sector 14",
  "Dwarka",
  "Dwarka Mor",
  "Nawada",
  "Uttam Nagar West",
  "Uttam Nagar East",
  "Janakpuri West",
  "Janakpuri East",
  "Tilak Nagar",
  "Subhash Nagar",
  "Tagore Garden",
  "Rajouri Garden",
  "Ramesh Nagar",
  "Moti Nagar",
  "Kirti Nagar",
  "Shadipur",
  "Patel Nagar",
  "Rajendra Place",
  "Karol Bagh",
  "Jhandewalan",
  "Ramakrishna Ashram Marg",
  "Barakhamba Road",
  "Mandi House",
  "Supreme Court",
  "Indraprastha",
  "Yamuna Bank",
  "Akshardham",
  "Mayur Vihar I",
  "Mayur Vihar Extension",
  "New Ashok Nagar",
  "Noida Sector 15",
  "Noida Sector 16",
  "Noida Sector 18",
  "Botanical Garden",
  "Golf Course",
  "Noida City Centre",
  "Sector 34 Noida",
  "Sector 52 Noida",
  "Sector 61 Noida",
  "Sector 59 Noida",
  "Sector 62 Noida",
  "Noida Electronic City",
  "Laxmi Nagar",
  "Nirman Vihar",
  "Preet Vihar",
  "Karkarduma",
  "Anand Vihar ISBT",
  "Kaushambi",
  "Vaishali",
  "Ashok Park Main",
  "Punjabi Bagh",
  "Punjabi Bagh West",
  "Shivaji Park",
  "Madipur",
  "Paschim Vihar East",
  "Paschim Vihar West",
  "Peeragarhi",
  "Udyog Nagar",
  "Maharaja Surajmal Stadium",
  "Nangloi",
  "Nangloi Railway Station",
  "Rajdhani Park",
  "Mundka",
  "Mundka Industrial Area (MIA)",
  "Ghevra",
  "Tikri Kalan",
  "Tikri Border",
  "Pandit Shree Ram Sharma",
  "Bahadurgarh City",
  "Brigadier Hoshiar Singh",
  "Satguru Ram Singh Marg",
  "Lal Quila",
  "Jama Masjid",
  "Delhi Gate",
  "ITO",
  "Janpath",
  "Khan Market",
  "JLN Stadium",
  "Jangpura",
  "Lajpat Nagar",
  "Moolchand",
  "Kailash Colony",
  "Nehru Place",
  "Kalkaji Mandir",
  "Govind Puri",
  "Harkesh Nagar Okhla",
  "Jasola Apollo",
  "Sarita Vihar",
  "Mohan Estate",
  "Tughlakabad Station",
  "Badarpur Border",
  "Sarai",
  "NHPC Chowk",
  "Mewala Maharajpur",
  "Sector 28",
  "Badkal Mor",
  "Old Faridabad",
  "Neelam Chowk Ajronda",
  "Bata Chowk",
  "Escorts Mujesar",
  "Sant Surdas (Sihi)",
  "Raja Nahar Singh (Ballabhgarh)",
  "Majlis Park",
  "Burari",
  "Jharoda Majra",
  "Jagatpur Village",
  "Soorghat",
  "Sonia Vihar",
  "Khajuri Khas",
  "Bhajanpura",
  "Yamuna Vihar",
  "Maujpur-Babarpur",
  "Jafrabad",
  "East Azad Nagar",
  "Krishna Nagar",
  "Karkarduma Court",
  "I.P. Extension",
  "Mandawali West Vinod Nagar",
  "East Vinod Nagar Mayur Vihar II",
  "Trilokpuri Sanjay Lake",
  "Mayur Vihar Pocket I",
  "Sarai Kale Khan Nizamuddin",
  "Ashram",
  "Vinobapuri",
  "South Extension",
  "Sarojini Nagar",
  "Bhikaji Cama Place",
  "Sir M. Vishweshwaraiah Moti Bagh",
  "Durgabai Deshmukh South Campus",
  "Delhi Cantt.",
  "Naraina Vihar",
  "Mayapuri",
  "ESI Basaidarapur",
  "Shakurpur",
  "Shalimar Bagh",
  "Gokulpuri",
  "Johri Enclave",
  "Shiv Vihar",
  "Krishna Park Extension",
  "Dabri Mor Janakpuri South",
  "Dashrathpuri",
  "Palam",
  "Sadar Bazar Cantonment",
  "Terminal 1 IGI Airport",
  "Shankar Vihar",
  "Vasant Vihar",
  "Munirka",
  "R.K. Puram",
  "IIT",
  "Panchsheel Park",
  "Chirag Delhi",
  "Greater Kailash",
  "Nehru Enclave",
  "Okhla NSIC",
  "Sukhdev Vihar",
  "Jamia Millia Islamia",
  "Okhla Vihar",
  "Jasola Vihar Shaheen Bagh",
  "Kalindi Kunj",
  "Okhla Bird Sanctuary",
  "Deepali Chowk",
  "Madhuban Chowk",
  "Uttari Pitampura-Prashant Vihar",
  "Haiderpur Village",
  "Bhalaswa",
  "Nangli",
  "Najafgarh",
  "Dhansa Bus Stand",
  "Shivaji Stadium",
  "Dhaula Kuan",
  "Delhi Aerocity",
  "Airport T3",
  "Yashobhoomi Dwarka Sector 25",
  "Noida Sector 51",
  "Noida Sector 50",
  "Noida Sector 76",
  "Noida Sector 101",
  "Noida Sector 81",
  "NSEZ",
  "Noida Sector 83",
  "Noida Sector 137",
  "Noida Sector 142",
  "Noida Sector 143",
  "Noida Sector 144",
  "Noida Sector 145",
  "Noida Sector 146",
  "Noida Sector 147",
  "Noida Sector 148",
  "Knowledge Park II",
  "Pari Chowk",
  "Alpha 1",
  "Delta 1",
  "GNIDA Office",
  "Depot Station",
  "Sector 55-56",
  "Sector 54 Chowk",
  "Sector 53-54",
  "Sector 42-43",
  "Phase 1",
  "Phase 2",
  "Belvedere Towers",
  "Cyber City",
  "Moulsari Avenue",
  "Phase 3"
];

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      ...extraHeaders
    }
  });
}

export function isLiveProviderConfigured(env) {
  return isConfigured(env);
}

function logUpstream(what, detail) {
  // Visible in Cloudflare real-time logs. Never log the API key or response bodies.
  console.error(`[railradar] ${what}`, detail);
}

function matchStations(q) {
  const needle = q.toLowerCase();
  return METRO_STATIONS.filter((station) => station.toLowerCase().includes(needle));
}

export async function searchTrains(query, env) {
  const q = String(query || "").trim();
  if (!q) return json({ trains: [], stations: [], data_mode: "DEMO" });

  if (isLiveProviderConfigured(env)) {
    const stations = matchStations(q);
    try {
      const trains = searchLookup(await loadTrainLookup(env), q);
      // The lookup list only has ACTIVE trains; still let the user open an exact number.
      if (/^\d{1,8}$/.test(q) && !trains.some((t) => t.id === q)) {
        trains.unshift({ id: q, name: `Train ${q}` });
      }
      return json({ trains, stations, data_mode: "PROVIDER" });
    } catch (error) {
      logUpstream("search lookup failed", error && (error.upstreamStatus || error.message));
      if (/^\d{1,8}$/.test(q)) {
        return json({ trains: [{ id: q, name: `Train ${q}` }], stations, data_mode: "PROVIDER" });
      }
      return json({
        error: "LIVE_PROVIDER_UNAVAILABLE",
        message: "Train search is temporarily unavailable. Try entering the train number."
      }, 502);
    }
  }

  const needle = q.toLowerCase();
  const trains = Object.values(DEMO_TRAINS).filter((train) =>
    [train.id, train.name, train.from, train.to].some((value) => value.toLowerCase().includes(needle))
  );
  return json({ trains, stations: matchStations(q), data_mode: "DEMO" });
}

export async function getTrainRoute(id, env) {
  if (isLiveProviderConfigured(env)) {
    try {
      const res = await railradarGet(env, `/trains/${encodeURIComponent(id)}?haltsOnly=true`, { ttl: TTL.SCHEDULE });
      if (res.status === 200 && res.body && res.body.data) return json(mapRoute(id, res.body));
      if (res.status === 404) return json({ error: "TRAIN_NOT_FOUND" }, 404);
      logUpstream("route request failed", res.status);
      return json({ error: "ROUTE_PROVIDER_UNAVAILABLE", message: describeFailure(res.status, id).message }, 502);
    } catch (error) {
      logUpstream("route request error", error && error.name);
      return json({
        error: "ROUTE_PROVIDER_UNAVAILABLE",
        message: "Live data is temporarily unavailable. Please try again shortly."
      }, 502);
    }
  }
  const route = DEMO_TRAINS[id];
  return route ? json(route) : json({ error: "TRAIN_NOT_FOUND" }, 404);
}

export async function getTrainStatus(id, env) {
  if (isLiveProviderConfigured(env)) {
    try {
      const res = await railradarGet(env, `/trains/${encodeURIComponent(id)}/live?haltsOnly=true`, { ttl: TTL.LIVE });
      const cacheHeader = { "x-etn-cache": res.cached ? "HIT" : "MISS" };
      if (res.status === 200 && res.body && res.body.data) {
        return json(mapLiveStatus(id, res.body), 200, cacheHeader);
      }
      if (res.status !== 404 && res.status !== 422) logUpstream("status request failed", res.status);
      const failure = describeFailure(res.status, id);
      return json(unavailable(failure.error, failure.message), 200, cacheHeader);
    } catch (error) {
      logUpstream("status request error", error && error.name);
      return json(unavailable("LIVE_PROVIDER_UNAVAILABLE", "Live data is temporarily unavailable. Please try again shortly."));
    }
  }
  return json({
    status: "SCHEDULED", source: "demo-timetable", last_updated: null,
    message: "Sample timetable only; no live train position is available."
  });
}

export { json };
