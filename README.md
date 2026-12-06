# Easy Track Now — Frontend + Cloudflare Worker API

Easy Track Now is a lightweight transport web-app with a small backend built as a **Cloudflare Worker with Static Assets**. The frontend only calls same-origin `/api/...` endpoints; the **RailRadar API key lives on the server** (a Cloudflare environment variable) and is never sent to the browser.

## Current functionality

- Train search through `/api/search?q=...` (train number or name, plus Delhi Metro stations).
- **Live train running status through `/api/train/:id/status`**, powered by [RailRadar](https://railradar.in/docs): status badge, delay, last/next station, last-update time, speed, platform, per-stop actual/expected times, and cancellation/diversion notices.
- Train timetable through `/api/train/:id/route`.
- API health through `/api/health` (reports whether the live provider is configured).
- The train screen refreshes every 60 seconds while it is open **and the tab is visible**, and has a manual Refresh button.
- **Updated Delhi-NCR Metro Map & Planner (Dec 2026)**: Interactive SVG network map, official DMRC map link (updated 22 Nov 2026), searchable directory of all operational corridors (416 km / 303 stations across DMRC incl. Phase IV Pink Ring & Magenta Ext., Noida Aqua Line, and Gurugram Rapid Metro), circular Pink Line routing, and FOB transfers.
- **Searchable station pickers**: the Metro planner's From/To fields are type-to-search boxes (tap or use arrow keys + Enter; matches by name, ignores hyphens/case, shows line colours, and typing a line name such as "pink" lists its stations).
- Saved trains/routes and recent trains in browser storage.

## How live tracking works

1. The browser asks `/api/train/12919/status`.
2. The Worker reads `RAILRADAR_API_KEY` from its environment and calls `GET https://api.railradar.in/v1/trains/12919/live` with `Authorization: Bearer <key>`.
3. The response is mapped to the app's status contract (below) and returned to the browser.

Without `RAILRADAR_API_KEY`, the app runs in **demo mode**: only the fictional sample trains `90001` and `90002` are available and the status is always `SCHEDULED`, never `LIVE`.

### Status labels (trust rules)

| Label | Meaning |
|---|---|
| `LIVE` | RailRadar says `isLive: true` **and** gave a valid update timestamp that is under 10 minutes old (`CONFIG.LIVE_MAX_MIN`). |
| `LAST UPDATED` | A position/delay exists but is not live, or a live report is older than 10 minutes. Shown as "Last seen", not "Here". |
| `SCHEDULED` | Timetable only (demo mode, train not started, or cancelled). |
| `DATA UNAVAILABLE` | Provider error, quota reached, unknown train, or LIVE without a timestamp. A readable message is shown; the timetable is used if available. |

### Data limitations

RailRadar is an independent service that builds positions from **crowdsourced GPS shared by passengers on board**. It is not affiliated with Indian Railways, and positions can lag or be missing. The Delhi Metro planner is a small sample network and has no live vehicle data. Check RailRadar's terms for attribution and redistribution rules before going public.

## Project structure
```text
.
├── index.html
├── assets/
│   ├── app.js
│   └── styles.css
├── worker.js                   # Worker entry point: routes /api/* to the handlers below
├── wrangler.jsonc              # Worker + static assets config (set "name" to your Worker's name)
├── .assetsignore               # keeps backend/tests/config out of the public static files
├── public/                     # backend endpoint code
│   ├── _lib/
│   │   ├── provider.js         # endpoint logic + demo data
│   │   └── railradar.js        # RailRadar client (reads RAILRADAR_API_KEY), cache, response mappers
│   └── api/
│       ├── health.js
│       ├── search.js
│       └── train/[id]/
│           ├── route.js
│           └── status.js
├── tests/
│   ├── api.test.js             # demo-mode contract
│   ├── railradar.test.js       # RailRadar integration (stubbed fetch)
│   └── worker.test.js          # /api routing in worker.js
├── .dev.vars.example
├── package.json
├── _headers
└── README.md
```

> `public/` holds **backend code**, not public files. It is never uploaded as static assets (`.assetsignore`), and only `worker.js` exposes it, under `/api/*`. Static files are `index.html`, `assets/` and `_headers`.

## Configure RailRadar on Cloudflare
Variables and secrets can only be added to a Worker that has a script. This project has one (`worker.js`), so after the first deploy the **Settings → Variables and secrets** panel becomes editable.

1. Create an API key in the RailRadar developer dashboard (see <https://railradar.in/docs/authentication>).
2. Make sure `"name"` in `wrangler.jsonc` is exactly the name of your Worker in the Cloudflare dashboard, then push and let the build deploy it.
3. Cloudflare Dashboard → **Workers & Pages → your Worker → Settings → Variables and secrets → Add**:

   | Name | Type | Required | Value |
   |---|---|---|---|
   | `RAILRADAR_API_KEY` | **Secret** | yes | your RailRadar key (e.g. `rr_live_...`) |
   | `RAILRADAR_API_BASE` | Plaintext | no | defaults to `https://api.railradar.in/v1` |

4. Save/deploy. Open `https://<your-site>/api/health`. It should show `"data_mode": "PROVIDER_CONFIGURED"`.

`wrangler.jsonc` sets `"keep_vars": true`, so values added in the dashboard are not wiped by the next Git deploy. Never commit a real key.

## Run and test locally
Requirements: Node.js 18 or later.

```bash
npm test
```

To run the whole site **including the API**:

```bash
cp .dev.vars.example .dev.vars     # then put your real key in .dev.vars (git-ignored)
npx wrangler dev
```

Open the URL Wrangler prints. A plain static server (`python -m http.server`) serves the frontend but does not run the API.

The automated tests use a stubbed `fetch`; they never call RailRadar and need no key.

## Backend API contract

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | API health and data mode (`DEMO` or `PROVIDER_CONFIGURED`) |
| GET | `/api/search?q=12919` | Train number/name search (RailRadar active-train list) + Delhi Metro stations |
| GET | `/api/train/12919/route` | Timetable (`/v1/trains/{n}?haltsOnly=true`) |
| GET | `/api/train/12919/status` | Live running status (`/v1/trains/{n}/live?haltsOnly=true`) |

`/api/train/:id/status` always answers HTTP 200 for provider problems (with `status: "DATA UNAVAILABLE"`, an `error` code and a safe `message`), and 400 for an invalid train number. Example success body:

```json
{
  "status": "LIVE",
  "source": "railradar",
  "last_updated": "2026-12-05T14:01:51+05:30",
  "run_status": "running",
  "delay_min": 4,
  "train_name": "Malwa SF Express",
  "from": "Dr. Ambedkar Nagar", "to": "Shri Mata Vaishno Devi Katra",
  "last_station": "Ujjain Jn",
  "next_station": "Maksi Jn",
  "current_location": { "code": "UJN", "name": "Ujjain Jn", "state": "at-station", "speed_kmph": 0, "is_actual_position": true },
  "exceptions": [],
  "stops": [
    { "code": "UJN", "name": "Ujjain Jn", "state": "departed",
      "scheduled_arrival": "2026-12-05T13:50:00+05:30", "actual_arrival": "2026-12-05T13:54:00+05:30",
      "delay_arrival": 4, "platform": "1", "day": 1 }
  ]
}
```

Error codes in `error`: `TRAIN_NOT_FOUND`, `TRAIN_NOT_RUNNING`, `LIVE_RATE_LIMITED`, `LIVE_NOT_AUTHORISED`, `LIVE_BAD_REQUEST`, `LIVE_PROVIDER_UNAVAILABLE`, `LIVE_BAD_RESPONSE`. Provider messages are never forwarded to the browser; details go to the Cloudflare function logs (`[railradar] ...`, without the key).

## RailRadar request quota and caching

RailRadar limits requests per plan (its docs list a Free/Sandbox plan of **100 requests per month** and 10 per minute at the time of writing; see <https://railradar.in/pricing> and <https://railradar.in/docs/rate-limits>). Every request with a valid key counts, even errors. To stay within quota the app:

- makes **one** provider request per train-screen load and per refresh (the live response already contains the stop list; the timetable endpoint is only used as a fallback);
- caches live responses at the Cloudflare edge for 60 s, timetables for 6 h and the train-name list for 6 h (best effort via the Workers Cache API; check the `x-etn-cache: HIT|MISS` header on `/api/train/:id/status`);
- pauses auto-refresh while the tab is hidden and stops it for completed/cancelled journeys or after an error.

On a small plan, increase `CONFIG.REFRESH_MS` in `assets/app.js` (or move to a paid plan). Because `/assets/*` is cached as immutable in `_headers`, bump the `?v=` number on the `app.js`/`styles.css` tags in `index.html` whenever you change those files.

## Deploy using GitHub + Cloudflare Workers
1. Push the contents of this folder to the root of a GitHub repository (`index.html`, `worker.js` and `wrangler.jsonc` at the repository root).
2. Cloudflare Dashboard → **Workers & Pages → Create → Import a repository** (a Worker, not a Pages project) and select the repository.
3. Build settings: build command blank; deploy command `npx wrangler deploy`; root directory = repository root.
4. After the first deploy, add the RailRadar variables as described above.

If you change the Worker's name in the dashboard, change `"name"` in `wrangler.jsonc` to match, otherwise the Git build fails.

## Before calling this production-ready

- Confirm RailRadar's terms, attribution and redistribution rules, and choose a plan that fits your traffic.
- Add rate limiting/monitoring for your own `/api` routes so visitors cannot burn your provider quota.
- Add complete and verified metro data; live metro vehicle positions need a separate operator feed.
- Test on the deployed Cloudflare URL with real RailRadar data. The automated tests only verify the contract with stubbed responses.
