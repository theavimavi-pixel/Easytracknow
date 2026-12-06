/* =========================================================================
       1. Global Configuration
       ========================================================================= */
    var CONFIG = {
      API_BASE: window.location.origin, // Same-origin Cloudflare Pages Functions API
      SLOW_MS: 8000,      // Threshold before showing slow-response dialog
      REFRESH_MS: 60000,  // Train screen auto-refresh interval (paused while the tab is hidden)
      LIVE_MAX_MIN: 10,   // LIVE data older than 10 min downgrades to LAST UPDATED
      EST_MAX_MIN: 120    // ESTIMATED data older than 2 h downgrades to LAST UPDATED
    };

    /* =========================================================================
       2. Delhi Metro Network Data & Demo Trains
       ========================================================================= */
    var METRO = {
  "Red": {
    "color": "#ef4444",
    "code": "Line 1",
    "status": "Operational",
    "stations": [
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
      "Rithala"
    ]
  },
  "Yellow": {
    "color": "#eab308",
    "code": "Line 2",
    "status": "Operational",
    "stations": [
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
      "Kashmere Gate",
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
      "Millennium City Centre Gurugram"
    ]
  },
  "Blue": {
    "color": "#3b82f6",
    "code": "Line 3",
    "status": "Operational",
    "stations": [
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
      "Rajiv Chowk",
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
      "Noida Electronic City"
    ]
  },
  "Blue Branch": {
    "color": "#60a5fa",
    "code": "Line 4",
    "status": "Operational",
    "stations": [
      "Yamuna Bank",
      "Laxmi Nagar",
      "Nirman Vihar",
      "Preet Vihar",
      "Karkarduma",
      "Anand Vihar ISBT",
      "Kaushambi",
      "Vaishali"
    ]
  },
  "Green": {
    "color": "#22c55e",
    "code": "Line 5",
    "status": "Operational",
    "stations": [
      "Inderlok",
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
      "Brigadier Hoshiar Singh"
    ]
  },
  "Green Branch": {
    "color": "#4ade80",
    "code": "Line 5 Branch",
    "status": "Operational",
    "stations": [
      "Kirti Nagar",
      "Satguru Ram Singh Marg",
      "Ashok Park Main"
    ]
  },
  "Violet": {
    "color": "#a855f7",
    "code": "Line 6",
    "status": "Operational",
    "stations": [
      "Kashmere Gate",
      "Lal Quila",
      "Jama Masjid",
      "Delhi Gate",
      "ITO",
      "Mandi House",
      "Janpath",
      "Central Secretariat",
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
      "Raja Nahar Singh (Ballabhgarh)"
    ]
  },
  "Pink": {
    "color": "#ec4899",
    "code": "Line 7 (Ring)",
    "circular": true,
    "status": "Operational · Phase IV Ring",
    "stations": [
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
      "Welcome",
      "East Azad Nagar",
      "Krishna Nagar",
      "Karkarduma Court",
      "Karkarduma",
      "Anand Vihar ISBT",
      "I.P. Extension",
      "Mandawali West Vinod Nagar",
      "East Vinod Nagar Mayur Vihar II",
      "Trilokpuri Sanjay Lake",
      "Mayur Vihar Pocket I",
      "Mayur Vihar I",
      "Sarai Kale Khan Nizamuddin",
      "Ashram",
      "Vinobapuri",
      "Lajpat Nagar",
      "South Extension",
      "Dilli Haat INA",
      "Sarojini Nagar",
      "Bhikaji Cama Place",
      "Sir M. Vishweshwaraiah Moti Bagh",
      "Durgabai Deshmukh South Campus",
      "Delhi Cantt.",
      "Naraina Vihar",
      "Mayapuri",
      "Rajouri Garden",
      "ESI Basaidarapur",
      "Punjabi Bagh West",
      "Shakurpur",
      "Netaji Subhash Place",
      "Shalimar Bagh",
      "Azadpur"
    ]
  },
  "Pink Branch": {
    "color": "#f472b6",
    "code": "Line 7 Ext.",
    "status": "Operational",
    "stations": [
      "Maujpur-Babarpur",
      "Gokulpuri",
      "Johri Enclave",
      "Shiv Vihar"
    ]
  },
  "Magenta": {
    "color": "#d946ef",
    "code": "Line 8",
    "status": "Operational",
    "stations": [
      "Krishna Park Extension",
      "Janakpuri West",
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
      "Hauz Khas",
      "Panchsheel Park",
      "Chirag Delhi",
      "Greater Kailash",
      "Nehru Enclave",
      "Kalkaji Mandir",
      "Okhla NSIC",
      "Sukhdev Vihar",
      "Jamia Millia Islamia",
      "Okhla Vihar",
      "Jasola Vihar Shaheen Bagh",
      "Kalindi Kunj",
      "Okhla Bird Sanctuary",
      "Botanical Garden"
    ]
  },
  "Magenta Extension": {
    "color": "#e879f9",
    "code": "Line 8 · Phase IV",
    "status": "Operational (Mar 2026)",
    "stations": [
      "Deepali Chowk",
      "Madhuban Chowk",
      "Uttari Pitampura-Prashant Vihar",
      "Haiderpur Village",
      "Haiderpur Badli Mor",
      "Bhalaswa",
      "Majlis Park"
    ]
  },
  "Grey": {
    "color": "#9ca3af",
    "code": "Line 9",
    "status": "Operational",
    "stations": [
      "Dwarka",
      "Nangli",
      "Najafgarh",
      "Dhansa Bus Stand"
    ]
  },
  "Airport Express": {
    "color": "#f97316",
    "code": "Orange Line",
    "status": "Operational",
    "stations": [
      "New Delhi",
      "Shivaji Stadium",
      "Dhaula Kuan",
      "Delhi Aerocity",
      "Airport T3",
      "Dwarka Sector 21",
      "Yashobhoomi Dwarka Sector 25"
    ]
  },
  "Aqua": {
    "color": "#06b6d4",
    "code": "NMRC Noida",
    "status": "Operational · NMRC",
    "stations": [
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
      "Depot Station"
    ]
  },
  "Rapid Metro": {
    "color": "#14b8a6",
    "code": "RMGL Gurugram",
    "status": "Operational · Gurugram",
    "stations": [
      "Sector 55-56",
      "Sector 54 Chowk",
      "Sector 53-54",
      "Sector 42-43",
      "Phase 1",
      "Sikanderpur",
      "Phase 2",
      "Belvedere Towers",
      "Cyber City",
      "Moulsari Avenue",
      "Phase 3"
    ]
  }
};

    // Foot-over-bridge / walking interchanges between separate corridors
    var METRO_WALKS = [
      { a: "Dhaula Kuan", b: "Durgabai Deshmukh South Campus", label: "FOB Walk (Line 12)" },
      { a: "Sector 52 Noida", b: "Noida Sector 51", label: "Footbridge Transfer (Blue - Aqua)" }
    ];

    var DEMO_TRAINS = {
      "90001": {
        id: "90001",
        name: "NCR Intercity Express",
        from: "New Delhi",
        to: "Jaipur",
        stops: [
          { name: "New Delhi", scheduled: "06:15" },
          { name: "Delhi Cantt", scheduled: "06:35" },
          { name: "Gurugram", scheduled: "06:55" },
          { name: "Rewari", scheduled: "07:30" },
          { name: "Jaipur", scheduled: "09:45" }
        ]
      },
      "90002": {
        id: "90002",
        name: "Taj Morning Express",
        from: "Hazrat Nizamuddin",
        to: "Agra Cantt",
        stops: [
          { name: "Hazrat Nizamuddin", scheduled: "06:55" },
          { name: "Faridabad", scheduled: "07:18" },
          { name: "Palwal", scheduled: "07:45" },
          { name: "Mathura Jn", scheduled: "08:40" },
          { name: "Agra Cantt", scheduled: "09:40" }
        ]
      }
    };

    /* =========================================================================
       3. Helpers: Escaping, India Time (IST), Freshness Rules
       ========================================================================= */
    function esc(str) {
      return String(str == null ? "" : str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
    }

    function safeDecode(str) {
      try {
        return decodeURIComponent(str);
      } catch (_) {
        return str;
      }
    }

    /**
     * Returns current minutes past midnight in India Standard Time (UTC+05:30),
     * completely independent of the host device's local timezone.
     */
    function getIndiaMinutes() {
      var istMs = Date.now() + 330 * 60 * 1000;
      var d = new Date(istMs);
      return d.getUTCHours() * 60 + d.getUTCMinutes();
    }

    function parseHHMM(str) {
      if (typeof str !== "string") return null;
      var m = /^(\d{1,2}):(\d{2})$/.exec(str.trim());
      if (!m) return null;
      return parseInt(m[1], 10) * 60 + parseInt(m[2], 10);
    }

    /**
     * Evaluates status freshness against current time.
     * Enforces strict trust boundaries for LIVE, ESTIMATED, missing/future timestamps.
     */
    function checkFreshness(raw) {
      var out = Object.assign({}, raw && typeof raw === "object" ? raw : {});
      var allowed = { LIVE: true, ESTIMATED: true, SCHEDULED: true, "LAST UPDATED": true, "DATA UNAVAILABLE": true };

      if (!out.status || !allowed[out.status]) {
        out.status = "DATA UNAVAILABLE";
        return out;
      }
      if (out.status === "SCHEDULED" || out.status === "DATA UNAVAILABLE") {
        return out;
      }

      if (!out.last_updated) {
        out.status = "DATA UNAVAILABLE";
        return out;
      }

      var ts = Date.parse(out.last_updated);
      if (!Number.isFinite(ts)) {
        out.status = "DATA UNAVAILABLE";
        return out;
      }

      var ageMs = Date.now() - ts;
      // Reject future timestamps (> 2 minutes ahead of clock)
      if (ageMs < -2 * 60 * 1000) {
        out.status = "DATA UNAVAILABLE";
        return out;
      }

      var ageMin = Math.max(0, Math.floor(ageMs / 60000));
      out.ageMin = ageMin;

      if (out.status === "LIVE" && ageMs > CONFIG.LIVE_MAX_MIN * 60 * 1000) {
        out.status = "LAST UPDATED";
      } else if (out.status === "ESTIMATED" && ageMs > CONFIG.EST_MAX_MIN * 60 * 1000) {
        out.status = "LAST UPDATED";
      }
      return out;
    }

    /**
     * Formats an ISO timestamp (or epoch ms) as HH:MM in India Standard Time,
     * independent of the device's timezone. Returns "" if it cannot be parsed.
     */
    function fmtIst(value) {
      var ms = typeof value === "number" ? value : Date.parse(value);
      if (!Number.isFinite(ms)) return "";
      var d = new Date(ms + 330 * 60 * 1000);
      var hh = String(d.getUTCHours()).padStart(2, "0");
      var mm = String(d.getUTCMinutes()).padStart(2, "0");
      return hh + ":" + mm;
    }

    function timeAgo(ageMin) {
      if (!Number.isFinite(ageMin) || ageMin < 1) return "Just now";
      if (ageMin < 60) return ageMin + " min ago";
      var h = Math.floor(ageMin / 60);
      return h + (h === 1 ? " hour ago" : " hours ago");
    }

    function isNum(v) {
      return typeof v === "number" && Number.isFinite(v);
    }

    function delayLabel(min) {
      if (!isNum(min)) return "";
      var m = Math.round(min);
      if (m > 0) return m + " min late";
      if (m < 0) return Math.abs(m) + " min early";
      return "On time";
    }

    /* =========================================================================
       4. Metro Graph & Shortest-Path Planner (Dijkstra)
       ========================================================================= */
    function allStations() {
      var seen = Object.create(null);
      var list = [];
      Object.keys(METRO).forEach(function (line) {
        METRO[line].stations.forEach(function (st) {
          if (!seen[st]) {
            seen[st] = true;
            list.push(st);
          }
        });
      });
      return list;
    }

    function matchStation(name) {
      if (typeof name !== "string") return null;
      var q = name.trim().toLowerCase();
      if (!q) return null;
      var list = allStations();
      for (var i = 0; i < list.length; i++) {
        if (list[i].toLowerCase() === q) return list[i];
      }
      return null;
    }

    /* ---- Station search helpers (used by the From/To pickers and the directory) ---- */
    function normText(str) {
      return String(str == null ? "" : str)
        .toLowerCase()
        .replace(/&/g, " and ")
        .replace(/[^a-z0-9]+/g, " ")
        .trim();
    }

    var stationIndexCache = null;
    function stationIndex() {
      if (stationIndexCache) return stationIndexCache;
      var byName = Object.create(null);
      var list = [];
      Object.keys(METRO).forEach(function (line) {
        METRO[line].stations.forEach(function (st) {
          if (!byName[st]) {
            byName[st] = { name: st, norm: normText(st), lines: [] };
            list.push(byName[st]);
          }
          if (byName[st].lines.indexOf(line) === -1) byName[st].lines.push(line);
        });
      });
      list.sort(function (a, b) { return a.name < b.name ? -1 : (a.name > b.name ? 1 : 0); });
      stationIndexCache = list;
      return list;
    }

    /**
     * Ranks stations for a typed query: exact, then starts-with, then word-starts-with,
     * then every-word, then contains, then (for 3+ chars) stations on a matching line.
     * An empty query returns every station A-Z.
     */
    function searchStations(query) {
      var q = normText(query);
      var list = stationIndex();
      if (!q) return list.slice();
      var tokens = q.split(" ");
      var scored = [];
      list.forEach(function (e) {
        var hay = " " + e.norm;
        var score = -1;
        if (e.norm === q) score = 0;
        else if (e.norm.indexOf(q) === 0) score = 1;
        else if (hay.indexOf(" " + q) !== -1) score = 2;
        else if (tokens.every(function (t) { return hay.indexOf(" " + t) !== -1; })) score = 3;
        else if (e.norm.indexOf(q) !== -1) score = 4;
        else if (q.length >= 3 && e.lines.some(function (ln) { return normText(ln).indexOf(q) === 0; })) score = 5;
        if (score >= 0) scored.push({ e: e, score: score });
      });
      scored.sort(function (a, b) {
        return a.score - b.score || (a.e.name < b.e.name ? -1 : (a.e.name > b.e.name ? 1 : 0));
      });
      return scored.map(function (x) { return x.e; });
    }

    function highlightMatch(name, query) {
      var t = String(query || "").trim().toLowerCase();
      if (!t) return esc(name);
      var i = name.toLowerCase().indexOf(t);
      if (i < 0) return esc(name);
      return esc(name.slice(0, i)) + "<mark>" + esc(name.slice(i, i + t.length)) + "</mark>" + esc(name.slice(i + t.length));
    }

    function stationPickerHtml(id, label) {
      return '<div class="field">' +
        '<label for="' + id + '">' + label + '</label>' +
        '<div class="sp-box">' +
          '<input id="' + id + '" class="sp-input" type="text" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="' + id + 'List" autocomplete="off" autocapitalize="words" autocorrect="off" spellcheck="false" enterkeyhint="go" placeholder="Search station (e.g. Hauz Khas)" />' +
          '<button type="button" class="sp-clear" aria-label="Clear ' + label.toLowerCase() + '" hidden>&times;</button>' +
          '<ul id="' + id + 'List" class="sp-list" role="listbox" aria-label="' + label + ' suggestions" hidden></ul>' +
        '</div>' +
      '</div>';
    }

    /**
     * Type-to-search station picker. Tap/click or arrow keys + Enter to choose.
     * Returns { input, get, set, resolve, onPick }.
     */
    function makeStationPicker(id) {
      var input = document.getElementById(id);
      var list = document.getElementById(id + "List");
      var clearBtn = input.parentNode.querySelector(".sp-clear");
      var MAX_SHOWN = 60;
      var shown = [];
      var active = -1;
      var pickHandler = null;

      function syncClear() { clearBtn.hidden = !input.value; }
      function markValid() { input.classList.remove("sp-unmatched"); input.removeAttribute("aria-invalid"); }
      function isOpen() { return !list.hidden; }

      function close() {
        list.hidden = true;
        input.setAttribute("aria-expanded", "false");
        input.removeAttribute("aria-activedescendant");
        active = -1;
      }

      function setActive(i, scroll) {
        var items = list.children;
        if (active >= 0 && items[active]) {
          items[active].classList.remove("is-active");
          items[active].setAttribute("aria-selected", "false");
        }
        active = i;
        if (i >= 0 && items[i]) {
          items[i].classList.add("is-active");
          items[i].setAttribute("aria-selected", "true");
          input.setAttribute("aria-activedescendant", items[i].id);
          if (scroll) items[i].scrollIntoView({ block: "nearest" });
        } else {
          input.removeAttribute("aria-activedescendant");
        }
      }

      function render(showAll) {
        var q = showAll ? "" : input.value;
        var all = searchStations(q);
        shown = all.slice(0, MAX_SHOWN);
        if (!shown.length) {
          list.innerHTML = '<li class="sp-empty" role="presentation">No station matches &ldquo;' + esc(input.value.trim()) + '&rdquo;</li>';
        } else {
          list.innerHTML = shown.map(function (e, i) {
            var dots = e.lines.map(function (ln) {
              var color = (METRO[ln] && METRO[ln].color) || "#94a3b8";
              return '<span class="sp-dot" style="background:' + esc(color) + '"></span>';
            }).join("");
            return '<li id="' + id + 'Opt' + i + '" class="sp-item" role="option" aria-selected="false" data-i="' + i + '">' +
              '<span class="sp-name">' + highlightMatch(e.name, q) + '</span>' +
              '<span class="sp-dots" title="' + esc(e.lines.join(", ")) + ' line" aria-label="' + esc(e.lines.join(", ")) + ' line">' + dots + '</span>' +
            '</li>';
          }).join("") + (all.length > MAX_SHOWN
            ? '<li class="sp-more" role="presentation">' + (all.length - MAX_SHOWN) + ' more &middot; keep typing to narrow</li>'
            : "");
        }
        list.hidden = false;
        list.scrollTop = 0;
        input.setAttribute("aria-expanded", "true");
        active = -1;
        if (shown.length && normText(q)) setActive(0, false);
      }

      function choose(name, advance) {
        input.value = name;
        markValid();
        syncClear();
        close();
        if (advance && pickHandler) pickHandler(name);
      }

      input.addEventListener("input", function () { markValid(); syncClear(); render(false); });
      input.addEventListener("focus", function () {
        try { input.select(); } catch (e) { /* ignore */ }
        render(!!matchStation(input.value));
        if (window.matchMedia && window.matchMedia("(pointer: coarse)").matches) {
          setTimeout(function () { input.scrollIntoView({ block: "center", behavior: "smooth" }); }, 250);
        }
      });
      input.addEventListener("click", function () { if (!isOpen()) render(!!matchStation(input.value)); });
      input.addEventListener("blur", function () {
        close();
        var exact = matchStation(input.value);
        if (exact) { input.value = exact; markValid(); }
        else if (input.value.trim()) { input.classList.add("sp-unmatched"); input.setAttribute("aria-invalid", "true"); }
        syncClear();
      });
      input.addEventListener("keydown", function (ev) {
        var key = ev.key;
        if (key === "ArrowDown" || key === "ArrowUp") {
          ev.preventDefault();
          if (!isOpen()) { render(!!matchStation(input.value)); return; }
          if (!shown.length) return;
          var next = key === "ArrowDown" ? active + 1 : active - 1;
          if (next >= shown.length) next = 0;
          if (next < 0) next = shown.length - 1;
          setActive(next, true);
        } else if (key === "Enter") {
          if (isOpen() && active >= 0 && shown[active]) {
            ev.preventDefault();
            choose(shown[active].name, true);
          }
        } else if (key === "Escape") {
          if (isOpen()) { ev.preventDefault(); close(); }
        } else if (key === "Tab") {
          if (isOpen() && active >= 0 && shown[active] && normText(input.value)) choose(shown[active].name, false);
          else close();
        }
      });

      // Keep focus in the input while the list is pressed so the tap is not lost to a blur.
      list.addEventListener("mousedown", function (ev) { ev.preventDefault(); });
      list.addEventListener("click", function (ev) {
        var li = ev.target.closest(".sp-item");
        if (!li) return;
        var e = shown[parseInt(li.getAttribute("data-i"), 10)];
        if (e) choose(e.name, true);
      });
      clearBtn.addEventListener("mousedown", function (ev) { ev.preventDefault(); });
      clearBtn.addEventListener("click", function () {
        input.value = "";
        markValid();
        syncClear();
        input.focus();
        render(false);
      });

      return {
        input: input,
        get: function () { return matchStation(input.value) || ""; },
        set: function (name) { input.value = name || ""; markValid(); syncClear(); },
        resolve: function () {
          var exact = matchStation(input.value);
          if (exact) return exact;
          return input.value.trim() ? ((searchStations(input.value)[0] || {}).name || "") : "";
        },
        onPick: function (fn) { pickHandler = fn; }
      };
    }

    /**
     * Plans the lowest-cost route between two Delhi Metro stations.
     * Edge weights: 1 per ride stop, 4 per line interchange.
     * Returns an array of legs: [{ line, stops: [...] }, ...] or null.
     */
    function planMetro(fromName, toName) {
      var start = matchStation(fromName);
      var end = matchStation(toName);
      if (!start || !end || start === end) return null;

      var TRANSFER_COST = 4;
      var lineNames = Object.keys(METRO);

      // Map each station to the lines serving it
      var stationLines = Object.create(null);
      lineNames.forEach(function (line) {
        METRO[line].stations.forEach(function (st) {
          if (!stationLines[st]) stationLines[st] = [];
          stationLines[st].push(line);
        });
      });

      // State key: "line||station"
      var dist = Object.create(null);
      var prev = Object.create(null);
      var visited = Object.create(null);
      var pq = [];

      function push(cost, line, station) {
        pq.push({ cost: cost, line: line, station: station });
      }

      (stationLines[start] || []).forEach(function (line) {
        var k = line + "||" + start;
        dist[k] = 0;
        push(0, line, start);
      });

      var bestEndKey = null;
      var bestEndCost = Infinity;

      while (pq.length > 0) {
        // Pop smallest cost node
        var minIdx = 0;
        for (var i = 1; i < pq.length; i++) {
          if (pq[i].cost < pq[minIdx].cost) minIdx = i;
        }
        var cur = pq.splice(minIdx, 1)[0];
        var curKey = cur.line + "||" + cur.station;
        if (visited[curKey]) continue;
        visited[curKey] = true;

        if (cur.station === end) {
          bestEndKey = curKey;
          bestEndCost = cur.cost;
          break;
        }

        // 1. Adjacent stops on the same line (cost + 1)
        var stops = METRO[cur.line].stations;
        var idx = stops.indexOf(cur.station);
        var neighbors = [];
        if (idx > 0) neighbors.push(stops[idx - 1]);
        if (idx >= 0 && idx < stops.length - 1) neighbors.push(stops[idx + 1]);
        if (METRO[cur.line].circular && stops.length > 2) {
          if (idx === 0) neighbors.push(stops[stops.length - 1]);
          if (idx === stops.length - 1) neighbors.push(stops[0]);
        }

        for (var n = 0; n < neighbors.length; n++) {
          var nextSt = neighbors[n];
          var nk = cur.line + "||" + nextSt;
          var nc = cur.cost + 1;
          if (dist[nk] === undefined || nc < dist[nk]) {
            dist[nk] = nc;
            prev[nk] = curKey;
            push(nc, cur.line, nextSt);
          }
        }

        // 2. Interchange to another line at the same station (cost + 4)
        var otherLines = stationLines[cur.station] || [];
        for (var j = 0; j < otherLines.length; j++) {
          var ol = otherLines[j];
          if (ol === cur.line) continue;
          var tk = ol + "||" + cur.station;
          var tc = cur.cost + TRANSFER_COST;
          if (dist[tk] === undefined || tc < dist[tk]) {
            dist[tk] = tc;
            prev[tk] = curKey;
            push(tc, ol, cur.station);
          }
        }

        // 3. Walking / FOB transfer to linked stations (cost + 6)
        for (var w = 0; w < METRO_WALKS.length; w++) {
          var wk = METRO_WALKS[w];
          var linked = wk.a === cur.station ? wk.b : (wk.b === cur.station ? wk.a : null);
          if (!linked) continue;
          var linkedLines = stationLines[linked] || [];
          for (var wl = 0; wl < linkedLines.length; wl++) {
            var ll = linkedLines[wl];
            var wKey = ll + "||" + linked;
            var wCost = cur.cost + TRANSFER_COST + 2;
            if (dist[wKey] === undefined || wCost < dist[wKey]) {
              dist[wKey] = wCost;
              prev[wKey] = curKey;
              push(wCost, ll, linked);
            }
          }
        }
      }

      if (!bestEndKey || !Number.isFinite(bestEndCost)) return null;

      // Reconstruct path of states
      var path = [];
      var walk = bestEndKey;
      while (walk) {
        var parts = walk.split("||");
        path.push({ line: parts[0], station: parts[1] });
        walk = prev[walk];
      }
      path.reverse();

      // Group consecutive states on the same line into legs
      var legs = [];
      for (var p = 0; p < path.length; p++) {
        var node = path[p];
        var lastLeg = legs[legs.length - 1];
        if (!lastLeg || lastLeg.line !== node.line) {
          legs.push({ line: node.line, stops: [node.station] });
        } else if (lastLeg.stops[lastLeg.stops.length - 1] !== node.station) {
          lastLeg.stops.push(node.station);
        }
      }

      // Filter out any degenerate single-stop legs
      legs = legs.filter(function (l) { return l.stops.length >= 2; });
      return legs.length ? legs : null;
    }

    /* =========================================================================
       5. Resilient LocalStorage Store (ent.saved & ent.recent)
       ========================================================================= */
    var Store = {
      readList: function (key) {
        try {
          var raw = localStorage.getItem(key);
          if (!raw) return [];
          var parsed = JSON.parse(raw);
          if (!Array.isArray(parsed)) return [];
          return parsed.filter(function (item) {
            return item && typeof item === "object";
          });
        } catch (_) {
          return [];
        }
      },
      writeList: function (key, list) {
        try {
          localStorage.setItem(key, JSON.stringify(Array.isArray(list) ? list : []));
        } catch (_) {
          // Ignore storage quota / privacy errors
        }
      },
      getSaved: function () {
        return this.readList("ent.saved");
      },
      saveItem: function (item) {
        if (!item || !item.key || !item.href) return;
        var list = this.getSaved().filter(function (x) { return x.key !== item.key; });
        list.unshift({ key: String(item.key), label: String(item.label || item.key), href: String(item.href) });
        this.writeList("ent.saved", list.slice(0, 30));
      },
      removeSaved: function (key) {
        var list = this.getSaved().filter(function (x) { return x.key !== key; });
        this.writeList("ent.saved", list);
      },
      addRecent: function (item) {
        if (!item || !item.label || !item.href) return;
        var list = this.readList("ent.recent").filter(function (x) { return x.href !== item.href; });
        list.unshift({ label: String(item.label), href: String(item.href) });
        this.writeList("ent.recent", list.slice(0, 8));
      },
      getRecent: function () {
        return this.readList("ent.recent");
      }
    };

    /* =========================================================================
       6. API Client with Slow-Response Dialog & Abortable Retry
       ========================================================================= */
    function fetchWithSlowDialog(url, opts) {
      opts = opts || {};
      return new Promise(function (resolve, reject) {
        var settled = false;
        var timer = null;
        var dlg = document.getElementById("slow");
        var btnRetry = document.getElementById("slowRetry");
        var btnKeep = document.getElementById("slowKeep");

        function clearTimer() {
          if (timer) { clearTimeout(timer); timer = null; }
        }
        function closeDlg() {
          if (dlg && dlg.open) dlg.close();
        }
        function cleanup() {
          clearTimer();
          closeDlg();
          if (btnRetry) btnRetry.onclick = null;
          if (btnKeep) btnKeep.onclick = null;
        }
        function armTimer() {
          clearTimer();
          timer = setTimeout(function () {
            if (settled) return;
            if (dlg && !dlg.open) dlg.showModal();
          }, CONFIG.SLOW_MS);
        }

        function attempt() {
          var ctrl = new AbortController();
          armTimer();

          if (btnRetry) {
            btnRetry.onclick = function () {
              if (settled) return;
              closeDlg();
              clearTimer();
              ctrl.abort();
              attempt();
            };
          }
          if (btnKeep) {
            btnKeep.onclick = function () {
              if (settled) return;
              closeDlg();
              armTimer();
            };
          }

          fetch(url, { signal: ctrl.signal })
            .then(function (res) {
              if (ctrl.signal.aborted || settled) return;
              if (res.status === 404 && opts.nullOn404) {
                settled = true;
                cleanup();
                resolve(null);
                return;
              }
              if (!res.ok) {
                // Prefer the server's human-readable message when it sent one.
                return res.json().catch(function () { return null; }).then(function (errBody) {
                  if (ctrl.signal.aborted || settled) return;
                  settled = true;
                  cleanup();
                  var msg = errBody && typeof errBody.message === "string" && errBody.message
                    ? errBody.message
                    : "Server answered " + res.status;
                  reject(new Error(msg));
                });
              }
              return res.json().then(function (data) {
                if (ctrl.signal.aborted || settled) return;
                settled = true;
                cleanup();
                resolve(data);
              }, function () {
                if (ctrl.signal.aborted || settled) return;
                settled = true;
                cleanup();
                reject(new Error("The server returned an unreadable response."));
              });
            })
            .catch(function (err) {
              if (ctrl.signal.aborted || settled) return;
              settled = true;
              cleanup();
              if (err && err.name === "TypeError") {
                reject(new Error("Could not reach the server. Check your internet connection."));
              } else {
                reject(new Error((err && err.message) || "Request failed."));
              }
            });
        }

        attempt();
      });
    }

    var Api = {
      isDemo: function () {
        return false; // API requests are routed through the backend; backend may return DEMO data.
      },
      search: function (query) {
        var q = String(query || "").trim();
        if (!q) return Promise.resolve({ trains: [], stations: [] });

        if (this.isDemo()) {
          var ql = q.toLowerCase();
          var trains = Object.keys(DEMO_TRAINS)
            .map(function (id) { return DEMO_TRAINS[id]; })
            .filter(function (tr) {
              return tr.id.toLowerCase().includes(ql) ||
                     tr.name.toLowerCase().includes(ql) ||
                     tr.from.toLowerCase().includes(ql) ||
                     tr.to.toLowerCase().includes(ql);
            });
          var stations = allStations().filter(function (st) {
            return st.toLowerCase().includes(ql);
          });
          return Promise.resolve({ trains: trains, stations: stations });
        }

        var url = CONFIG.API_BASE.replace(/\/$/, "") + "/api/search?q=" + encodeURIComponent(q);
        return fetchWithSlowDialog(url).then(function (data) {
          if (!data || typeof data !== "object") {
            return { trains: [], stations: [] };
          }
          return {
            trains: Array.isArray(data.trains) ? data.trains : [],
            stations: Array.isArray(data.stations) ? data.stations : []
          };
        });
      },
      health: function () {
        // Learns whether the backend has a live provider configured (cached for the session).
        if (State.mode) return Promise.resolve(State.mode);
        return fetch(CONFIG.API_BASE.replace(/\/$/, "") + "/api/health")
          .then(function (res) { return res.ok ? res.json() : null; })
          .then(function (data) {
            if (data && typeof data === "object" && data.data_mode) {
              State.mode = data.data_mode === "PROVIDER_CONFIGURED" ? "LIVE" : "DEMO";
            }
            return State.mode || "DEMO";
          })
          .catch(function () { return "DEMO"; });
      },
      getStatus: function (id) {
        var base = CONFIG.API_BASE.replace(/\/$/, "") + "/api/train/" + encodeURIComponent(id);
        return fetchWithSlowDialog(base + "/status");
      },
      getRoute: function (id) {
        var base = CONFIG.API_BASE.replace(/\/$/, "") + "/api/train/" + encodeURIComponent(id);
        return fetchWithSlowDialog(base + "/route", { nullOn404: true });
      },
      /**
       * Loads a train. The live status response already carries the full stop list, so the
       * timetable endpoint is only called when live stops are missing. This keeps provider
       * requests (and your RailRadar quota) to one per refresh.
       */
      getTrain: function (id) {
        var self = this;
        return self.getStatus(id).then(function (status) {
          if (status && Array.isArray(status.stops) && status.stops.length) {
            return {
              route: { id: id, name: status.train_name, from: status.from, to: status.to, stops: [] },
              status: status
            };
          }
          return self.getRoute(id).catch(function () { return undefined; }).then(function (route) {
            if (route === null) return null; // 404: unknown train
            if (route === undefined) {
              // Timetable lookup failed; still show what the status response told us.
              if (status && status.error === "TRAIN_NOT_FOUND") return null;
              route = { id: id, name: "Train " + id, stops: [] };
            }
            return { route: route, status: status };
          });
        });
      }
    };

    /* =========================================================================
       7. In-Memory UI State (preserves last search when navigating back)
       ========================================================================= */
    var State = {
      lastQuery: "",
      lastResultsHtml: "",
      mode: null // "LIVE" (RailRadar configured on the server) | "DEMO" | null (unknown yet)
    };

    /* =========================================================================
       8. Screens: Home, Train, Metro, Saved, Info
       ========================================================================= */
    function renderResultsHtml(data) {
      var trains = (data && Array.isArray(data.trains)) ? data.trains.filter(Boolean) : [];
      var stations = (data && Array.isArray(data.stations)) ? data.stations.filter(Boolean) : [];

      if (!trains.length && !stations.length) {
        return '<div class="card muted">No results found. Try a train number like <strong>' + (State.mode === "LIVE" ? "12919" : "90001") + '</strong> or a metro station like <strong>Hauz Khas</strong>.</div>';
      }

      var html = "";
      trains.forEach(function (tr) {
        if (!tr || !tr.id) return;
        html += '<a class="card-link" href="#/train/' + encodeURIComponent(tr.id) + '">' +
          '<div class="row-between"><strong>' + esc(tr.id) + ' &middot; ' + esc(tr.name || "Train") + '</strong>' +
          '<span class="badge ' + (Api.isDemo() ? 'b-sched">SCHEDULED' : 'b-live">TRAIN') + '</span></div>' +
          '<div class="muted" style="margin-top:4px;">' + esc(tr.from || "") + (tr.to ? " &rarr; " + esc(tr.to) : "") + '</div>' +
          '</a>';
      });

      stations.forEach(function (st) {
        var name = typeof st === "string" ? st : (st && st.name ? st.name : "");
        if (!name) return;
        html += '<a class="card-link" href="#/metro?from=' + encodeURIComponent(name) + '">' +
          '<div class="row-between"><strong>' + esc(name) + '</strong>' +
          '<span class="badge b-sched">METRO</span></div>' +
          '<div class="muted" style="margin-top:4px;">Plan a Delhi Metro route from ' + esc(name) + '</div>' +
          '</a>';
      });
      return html;
    }

    function screenHome(view) {
      document.title = "Easy Track Now";

      view.innerHTML =
        '<section class="home-panel">' +
          '<div class="home-heading"><strong>Easy Track Now</strong><a class="home-bell" href="#/info" aria-label="Notifications"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M10 21h4"/></svg></a></div>' +
          '<form id="searchForm" class="search-bar" autocomplete="off">' +
            '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>' +
            '<input id="q" type="search" placeholder="Search train, bus, metro, flight..." value="' + esc(State.lastQuery) + '" aria-label="Search transport" />' +
            '<button id="go" type="submit" class="search-submit" aria-label="Search"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m5 12 14 0M13 6l6 6-6 6"/></svg></button>' +
          '</form>' +
          '<div class="mode-grid">' +
            '<button type="button" class="mode-tile" data-mode="train"><svg width="29" height="29" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="17" rx="5"/><path d="M5 10h14M9 6h.01M15 6h.01M8 19l-2 3m10-3 2 3M8 15h8"/></svg><span>Train</span></button>' +
            '<button type="button" class="mode-tile" data-mode="bus"><svg width="29" height="29" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="16" rx="3"/><path d="M3 10h18M7 19v2m10-2v2M7 14h.01M17 14h.01"/><path d="M7 6h10"/></svg><span>Bus</span></button>' +
            '<a class="mode-tile" href="#/metro"><svg width="29" height="29" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m3 21 18-18M7 17l-3-3m7-1-3-3m7-1-3-3m7 7-3-3m-1 11-3-3m7-1-3-3"/></svg><span>Metro</span></a>' +
            '<button type="button" class="mode-tile" data-mode="flight"><svg width="29" height="29" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m2 16 8-4-5-8 2-1 8 7 5-2c2-1 3 1 1 3l-7 5-2 6-2 1v-6l-6 1z"/></svg><span>Flight</span></button>' +
          '</div>' +
          '<div id="results">' + (State.lastResultsHtml || '') + '</div>' +
          '<h2 class="section-title">Recent searches</h2>' +
          '<div id="recents"></div>' +
          '<a class="recent-card" href="#/metro"><div class="recent-title"><span class="recent-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg></span><strong>Nearby transport</strong></div><p>Nearby stations, stops and transport services</p></a>' +
          '<p id="modeNote" class="home-disclaimer">&nbsp;</p>' +
          '<nav class="home-nav" aria-label="Home navigation">' +
            '<a href="#/" aria-label="Home"><svg viewBox="0 0 24 24"><path d="M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg></a>' +
            '<a href="#/metro" aria-label="Map"><svg viewBox="0 0 24 24"><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15"/></svg></a>' +
            '<a href="#/saved" aria-label="Saved"><svg viewBox="0 0 24 24"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg></a>' +
            '<a href="#/info" aria-label="Profile"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg></a>' +
          '</nav>' +
          '' +
        '</section>';

      var TRAIN_ICON = '<span class="recent-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="17" rx="5"/><path d="M5 10h14M9 6h.01M15 6h.01M8 19l-2 3m10-3 2 3M8 15h8"/></svg></span>';
      var DEMO_RECENT_CARD = '<a class="recent-card" href="#/train/90001"><div class="recent-title"><span class="recent-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="17" rx="5"/><path d="M5 10h14M9 6h.01M15 6h.01M8 19l-2 3m10-3 2 3M8 15h8"/></svg></span><strong>Train running status</strong><span class="badge b-sched">SCHEDULED</span></div><p>Current status · Next station · Delay · Route</p></a>';

      // Fills the "Recent searches" block and the data-source note once the mode is known.
      function paintHome() {
        var note = document.getElementById("modeNote");
        var rec = document.getElementById("recents");
        if (!note || !rec) return; // user already navigated away
        var live = State.mode === "LIVE";
        note.textContent = live
          ? "Live train status by RailRadar (crowdsourced GPS, may lag or be unavailable). Delhi-NCR Metro map &amp; planner updated for Dec 2026 (303 network stations)."
          : "Sample data only. Add a RailRadar API key on the server to enable live train tracking.";

        var recents = Store.getRecent().filter(function (r) {
          return r && typeof r.href === "string" && r.href.indexOf("#") === 0 && typeof r.label === "string";
        });
        if (recents.length) {
          rec.innerHTML = recents.slice(0, 3).map(function (r) {
            return '<a class="recent-card" href="' + esc(r.href) + '"><div class="recent-title">' + TRAIN_ICON +
              '<strong>' + esc(r.label) + '</strong></div><p>Tap to see the latest running status</p></a>';
          }).join("");
        } else if (live) {
          rec.innerHTML = '<div class="card muted">Trains you look up will appear here. Try a train number such as <strong>12919</strong>.</div>';
        } else {
          rec.innerHTML = DEMO_RECENT_CARD;
        }
      }
      paintHome();
      if (!State.mode) Api.health().then(paintHome);

      var form = document.getElementById("searchForm");
      var input = document.getElementById("q");
      var btn = document.getElementById("go");
      var resultsEl = document.getElementById("results");

      function runSearch() {
        var q = input.value.trim();
        State.lastQuery = q;
        if (!q) {
          State.lastResultsHtml = "";
          resultsEl.innerHTML = "";
          return;
        }
        btn.disabled = true;
        resultsEl.innerHTML = '<div class="card muted">Searching&hellip;</div>';

        Api.search(q).then(function (data) {
          var html = renderResultsHtml(data);
          State.lastResultsHtml = html;
          resultsEl.innerHTML = html;
          btn.disabled = false;
        }).catch(function (err) {
          var msg = (err && err.message) ? err.message : "Something went wrong.";
          var errHtml = '<div class="card" style="border-color:var(--err-border);">' +
            '<div style="color:var(--err-fg);font-weight:600;margin-bottom:8px;">' + esc(msg) + '</div>' +
            '<button type="button" id="retrySearch" class="btn">Retry search</button>' +
            '</div>';
          State.lastResultsHtml = errHtml;
          resultsEl.innerHTML = errHtml;
          btn.disabled = false;
          var retryBtn = document.getElementById("retrySearch");
          if (retryBtn) retryBtn.onclick = runSearch;
        });
      }

      form.addEventListener("submit", function (e) {
        e.preventDefault();
        runSearch();
      });

      // Quick mode buttons
      view.querySelectorAll("button[data-mode]").forEach(function (tile) {
        tile.addEventListener("click", function () {
          var mode = tile.getAttribute("data-mode");
          if (mode === "train") {
            if (State.mode === "LIVE") {
              resultsEl.innerHTML = '<div class="card muted">Enter a train number, for example <strong>12919</strong>, in the search box above.</div>';
              input.focus();
            } else {
              input.value = "90001";
              runSearch();
            }
          } else {
            resultsEl.innerHTML = '<div class="card muted">' + esc(mode.charAt(0).toUpperCase() + mode.slice(1)) + ' live feeds are coming soon. Try searching a train number or Delhi Metro station above.</div>';
          }
        });
      });
    }

    var trainRefreshTimer = null;
    var trainVisHandler = null;
    var trainViewToken = 0; // bumped on every navigation so late responses never paint the wrong screen

    function stopTrainRefresh() {
      if (trainRefreshTimer) {
        clearInterval(trainRefreshTimer);
        trainRefreshTimer = null;
      }
      if (trainVisHandler) {
        document.removeEventListener("visibilitychange", trainVisHandler);
        trainVisHandler = null;
      }
    }

    /**
     * Normalises stops into one row model. Live stops (ISO timestamps from the provider status)
     * are preferred; otherwise the timetable stops (HH:MM) are used.
     */
    function buildStopRows(route, st) {
      if (st && Array.isArray(st.stops) && st.stops.length) {
        return st.stops.map(function (s) {
          var useArr = !!(s.scheduled_arrival || s.actual_arrival);
          var schedIso = useArr ? s.scheduled_arrival : s.scheduled_departure;
          var actualIso = useArr ? s.actual_arrival : s.actual_departure;
          var delay = useArr ? s.delay_arrival : s.delay_departure;
          if (!isNum(delay)) delay = null;
          var actual = actualIso ? fmtIst(actualIso) : "";
          // Provider-supplied per-stop delay lets us show an expected time for upcoming stops.
          if (!actual && delay !== null && schedIso) actual = fmtIst(Date.parse(schedIso) + delay * 60000);
          return {
            name: s.name, code: s.code || null, state: s.state || null,
            sched: fmtIst(schedIso), actual: actual, observed: !!actualIso,
            delay: delay, platform: s.platform || null, day: s.day || null
          };
        });
      }
      var stops = Array.isArray(route.stops)
        ? route.stops.filter(function (s) { return s && typeof s === "object" && s.name; })
        : [];
      return stops.map(function (s) {
        return {
          name: s.name, code: s.code || null, state: null,
          sched: s.scheduled || "",
          actual: s.expected && s.expected !== s.scheduled ? s.expected : "",
          observed: false, delay: null, platform: s.platform || null, day: s.day || null
        };
      });
    }

    function stopTimesHtml(r) {
      var sched = r.sched || "--:--";
      var dayTag = r.day && r.day > 1 ? '<span class="t-day">+' + (r.day - 1) + 'd</span>' : "";
      var chip = "";
      if (isNum(r.delay)) {
        var d = Math.round(r.delay);
        chip = d > 0 ? '<span class="delay-chip late">+' + d + 'm</span>'
          : d < 0 ? '<span class="delay-chip early">' + d + 'm</span>'
          : '<span class="delay-chip ok">On time</span>';
      }
      if (r.actual && r.actual !== sched) {
        var cls = isNum(r.delay) && r.delay > 0 ? "t-late" : "t-ok";
        return '<span class="stop-times"><span class="' + cls + '">' + esc(r.actual) + '</span>' +
          '<span class="t-sched">' + esc(sched) + '</span>' + dayTag + chip + '</span>';
      }
      return '<span class="stop-times"><span class="' + (r.observed ? "t-ok" : "muted") + '">' + esc(sched) + '</span>' +
        dayTag + chip + '</span>';
    }

    function screenTrain(view, rawId) {
      stopTrainRefresh();
      var id = safeDecode(rawId || "").trim();
      if (!id) {
        screenHome(view);
        return;
      }
      var token = ++trainViewToken;
      function active() { return token === trainViewToken; }

      document.title = "Train " + id + " — Easy Track Now";
      view.innerHTML = '<div class="card muted">Loading train ' + esc(id) + '&hellip;</div>';

      var current = null;   // { route, status } from the latest successful load
      var busy = false;     // a refresh request is in flight
      var refreshErr = "";  // message from a failed refresh (previous data stays on screen)
      var loadedAt = 0;

      function render() {
        var route = current.route;
        var rawStatus = current.status || { status: "SCHEDULED" };
        var st = checkFreshness(rawStatus);
        var isProvider = rawStatus.source === "railradar";
        var isLive = st.status === "LIVE";
        var hasLiveInfo = isProvider && (st.status === "LIVE" || st.status === "LAST UPDATED");
        var cur = st.current_location && typeof st.current_location === "object" ? st.current_location : null;
        var rows = buildStopRows(route, st);

        // Which stop is the train at / last seen at?
        var hereIdx = -1;
        if (hasLiveInfo && cur && cur.code) {
          for (var i = 0; i < rows.length; i++) {
            if (rows[i].code && rows[i].code === cur.code) { hereIdx = i; break; }
          }
        }
        if (hereIdx < 0 && hasLiveInfo && st.last_station) {
          for (var j = 0; j < rows.length; j++) {
            if (String(rows[j].name).toLowerCase() === String(st.last_station).toLowerCase()) { hereIdx = j; break; }
          }
        }
        var atStation = !!(cur && cur.state === "at-station");
        var hereTag = isLive ? (atStation ? "Here" : "Last passed") : "Last seen";

        var title = route.name || st.train_name || ("Train " + id);
        var badgeClass = st.status === "LIVE" ? "b-live" : (st.status === "DATA UNAVAILABLE" ? "b-err" : "b-sched");

        // --- headline status text ---
        var runStatus = st.run_status;
        var statusText;
        if (runStatus === "cancelled") statusText = "Cancelled";
        else if (runStatus === "not-started") statusText = "Not started yet";
        else if (runStatus === "completed") {
          statusText = "Journey completed" + (isNum(st.delay_min) ? " (" + delayLabel(st.delay_min).toLowerCase() + ")" : "");
        }
        else if (hasLiveInfo && isNum(st.delay_min)) statusText = delayLabel(st.delay_min) + (isLive ? "" : " (at last update)");
        else if (isLive) statusText = "Running";
        else statusText = "Scheduled information only";

        var nextHtml = st.next_station
          ? '<div class="meta-box"><span class="meta-label">Next station</span><strong class="meta-val">' + esc(st.next_station) + '</strong></div>'
          : '<div class="meta-box"><span class="meta-label">Route</span><strong class="meta-val">' + esc(route.from || "") + (route.to ? " &rarr; " + esc(route.to) : "") + '</strong></div>';

        var liveMetaHtml = "";
        if (hasLiveInfo) {
          if (st.last_station) {
            var subParts = [];
            if (cur && cur.state === "at-station") subParts.push("At station");
            else if (cur && cur.state === "departed") subParts.push("Departed");
            if (cur && isNum(cur.speed_kmph)) subParts.push(Math.round(cur.speed_kmph) + " km/h");
            liveMetaHtml += '<div class="meta-box"><span class="meta-label">Last station</span><strong class="meta-val">' + esc(st.last_station) + '</strong>' +
              (subParts.length ? '<span class="meta-sub">' + esc(subParts.join(" · ")) + '</span>' : '') + '</div>';
          }
          if (st.last_updated) {
            liveMetaHtml += '<div class="meta-box"><span class="meta-label">Updated</span><strong class="meta-val">' + esc(timeAgo(st.ageMin)) + '</strong>' +
              '<span class="meta-sub">' + esc(fmtIst(st.last_updated)) + ' IST</span></div>';
          }
        }

        // --- notices ---
        var notices = "";
        if (refreshErr) notices += '<div class="notice">' + esc(refreshErr) + '</div>';
        if (rawStatus.source === "demo-timetable") {
          notices += '<div class="notice">DEMO timetable only. This is not the train\'s live location or running status. Add a RailRadar API key on the server to enable tracking.</div>';
        }
        if (st.status === "DATA UNAVAILABLE" && rawStatus.message) {
          notices += '<div class="notice">' + esc(rawStatus.message) + '</div>';
        } else if (st.status === "DATA UNAVAILABLE" && isProvider) {
          notices += '<div class="notice">Live data for this train could not be verified, so no position is shown.</div>';
        }
        if (isProvider && st.status === "LAST UPDATED") {
          notices += '<div class="notice">No fresh position report. Showing the last known position and delay.</div>';
        }
        if (hasLiveInfo && cur && cur.is_actual_position === false) {
          notices += '<div class="notice">The provider marks this position as not directly observed.</div>';
        }
        (Array.isArray(st.exceptions) ? st.exceptions : []).forEach(function (ex) {
          if (!ex) return;
          notices += '<div class="notice"><span><strong>' + esc(String(ex.type || "Notice").replace(/_/g, " ")) + '</strong>' +
            (ex.message ? ' &mdash; ' + esc(ex.message) : '') + '</span></div>';
        });

        var stopsHtml = rows.map(function (r, idx) {
          var isHere = idx === hereIdx;
          var passed = !isHere && r.state === "departed";
          return '<li class="' + (isHere ? "here" : (passed ? "passed" : "")) + '">' +
            '<span class="stop-name">' + esc(r.name) +
              (isHere ? ' <span class="stop-tag">(' + hereTag + ')</span>' : '') +
              (r.platform ? '<span class="stop-sub">Platform ' + esc(r.platform) + '</span>' : '') +
            '</span>' +
            stopTimesHtml(r) +
          '</li>';
        }).join("");

        var isSaved = Store.getSaved().some(function (x) { return x.key === "train:" + id; });

        var refreshHtml = isProvider
          ? '<div class="refresh-row"><span class="muted">' +
              (shouldAutoRefresh() ? 'Auto-refreshes every ' + Math.round(CONFIG.REFRESH_MS / 1000) + ' s while this tab is open' : 'Auto-refresh is off') +
            '</span><button type="button" id="refreshBtn" class="btn"' + (busy ? ' disabled' : '') + '>' + (busy ? 'Refreshing&hellip;' : 'Refresh') + '</button></div>'
          : '';

        view.innerHTML =
          '<div style="margin-bottom:10px;"><a href="#/" class="muted">&larr; Back to search</a></div>' +
          notices +
          '<div class="card">' +
            '<div class="row-between">' +
              '<div><div class="muted" style="font-size:0.78rem;">Train ' + esc(id) + '</div><h1 style="font-size:1.15rem;">' + esc(title) + '</h1></div>' +
              '<span class="badge ' + badgeClass + '">' + esc(st.status) + '</span>' +
            '</div>' +
            '<div class="meta-grid">' +
              '<div class="meta-box"><span class="meta-label">Status</span><strong class="meta-val">' + esc(statusText) + '</strong></div>' +
              nextHtml +
              liveMetaHtml +
            '</div>' +
            refreshHtml +
            '<div style="margin-top:12px;">' +
              '<button type="button" id="saveTrain" class="btn" style="width:100%;">' + (isSaved ? "Saved" : "Save train") + '</button>' +
            '</div>' +
          '</div>' +
          '<div class="card">' +
            '<h2 style="font-size:0.95rem;margin-bottom:6px;">' + (rows.length ? 'Route stops' : 'Route') + '</h2>' +
            (rows.length
              ? '<ol class="stops">' + stopsHtml + '</ol>'
              : '<p class="muted">No stop list is available for this train right now.</p>') +
          '</div>' +
          (isProvider
            ? '<p class="src-credit">Live data: RailRadar, an independent service using crowdsourced GPS from passengers on board. Positions can lag or be unavailable. Not affiliated with Indian Railways.</p>'
            : '');

        var saveBtn = document.getElementById("saveTrain");
        if (saveBtn) {
          saveBtn.onclick = function () {
            Store.saveItem({
              key: "train:" + id,
              label: id + " " + title,
              href: "#/train/" + encodeURIComponent(id)
            });
            saveBtn.textContent = "Saved";
          };
        }
        var refreshBtn = document.getElementById("refreshBtn");
        if (refreshBtn) refreshBtn.onclick = refresh;
      }

      function shouldAutoRefresh() {
        var s = current && current.status;
        if (!s || s.source !== "railradar" || s.error) return false; // after an error use the Refresh button
        return s.run_status !== "completed" && s.run_status !== "cancelled";
      }

      function startAutoRefresh() {
        stopTrainRefresh();
        if (!active() || !shouldAutoRefresh()) return;
        trainRefreshTimer = setInterval(function () {
          if (!active()) { stopTrainRefresh(); return; }
          if (document.hidden) return; // do not spend provider requests in background tabs
          refresh();
        }, CONFIG.REFRESH_MS);
        trainVisHandler = function () {
          if (!active() || document.hidden) return;
          if (Date.now() - loadedAt >= CONFIG.REFRESH_MS) refresh();
        };
        document.addEventListener("visibilitychange", trainVisHandler);
      }

      function refresh() {
        if (busy || !active() || !current) return;
        busy = true;
        refreshErr = "";
        render();
        Api.getStatus(id).then(function (status) {
          if (!active()) return;
          var hadLiveStops = !!(current.status && Array.isArray(current.status.stops) && current.status.stops.length);
          if (status && status.status === "DATA UNAVAILABLE" && status.error && hadLiveStops) {
            // Keep the last good data on screen and say why it was not refreshed.
            refreshErr = status.message || "Live data is temporarily unavailable.";
            return;
          }
          var route = current.route;
          if (status && Array.isArray(status.stops) && status.stops.length) {
            route = { id: id, name: status.train_name || route.name, from: status.from, to: status.to, stops: [] };
          }
          current = { route: route, status: status };
          loadedAt = Date.now();
        }).catch(function (err) {
          if (!active()) return;
          refreshErr = (err && err.message) || "Could not refresh. Check your connection.";
        }).then(function () {
          busy = false;
          if (!active()) return;
          render();
          startAutoRefresh();
        });
      }

      Api.getTrain(id).then(function (payload) {
        if (!active()) return;
        if (!payload || !payload.route) {
          view.innerHTML =
            '<div class="card">' +
              '<h2 style="font-size:1.1rem;margin-bottom:6px;">Train not found</h2>' +
              '<p class="muted" style="margin-bottom:12px;">No schedule data available for <strong>' + esc(id) + '</strong>.</p>' +
              '<a href="#/" class="btn">Back to search</a>' +
            '</div>';
          return;
        }
        current = payload;
        loadedAt = Date.now();
        Store.addRecent({
          label: id + " " + (payload.route.name || "Train"),
          href: "#/train/" + encodeURIComponent(id)
        });
        render();
        startAutoRefresh();
      }).catch(function (err) {
        if (!active()) return;
        view.innerHTML =
          '<div class="card">' +
            '<div style="color:var(--err-fg);font-weight:600;margin-bottom:10px;">' + esc((err && err.message) || "Failed to load train.") + '</div>' +
            '<a href="#/" class="btn">Back to search</a>' +
          '</div>';
      });
    }

    function buildMetroMapSvg() {
      return '' +
        '<svg class="metro-svg" viewBox="0 0 640 520" role="img" aria-label="Interactive Delhi-NCR Metro Schematic Map (Dec 2026)">' +
          '<rect width="640" height="520" rx="14" fill="#0d1016"/>' +
          '<text x="16" y="24" fill="#98a2b3" font-size="11" font-weight="600">DELHI-NCR METRO NETWORK (DEC 2026 · 416 KM · 303 STATIONS)</text>' +

          '<!-- Pink Line Ring (Line 7) + Shiv Vihar Branch -->' +
          '<path d="M 270 115 L 365 92 L 455 110 L 495 165 L 495 295 L 430 355 L 305 372 L 195 320 L 170 215 L 220 140 Z" fill="none" stroke="#ec4899" stroke-width="4.5" stroke-linejoin="round" opacity="0.92"/>' +
          '<path d="M 455 110 L 505 78" fill="none" stroke="#f472b6" stroke-width="4" stroke-linecap="round"/>' +

          '<!-- Red Line (Line 1) -->' +
          '<path d="M 110 120 L 210 140 L 270 160 L 350 165 L 460 150 L 560 125" fill="none" stroke="#ef4444" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>' +

          '<!-- Yellow Line (Line 2) -->' +
          '<path d="M 290 55 L 290 125 L 350 165 L 340 235 L 340 290 L 315 365 L 280 435 L 220 485" fill="none" stroke="#eab308" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>' +

          '<!-- Blue Line (Line 3) + Vaishali Branch (Line 4) -->' +
          '<path d="M 70 335 L 135 280 L 190 245 L 265 235 L 340 235 L 405 245 L 470 265 L 545 310 L 605 310" fill="none" stroke="#3b82f6" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<path d="M 445 258 L 510 220 L 575 205" fill="none" stroke="#60a5fa" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +

          '<!-- Green Line (Line 5) + Kirti Nagar Branch -->' +
          '<path d="M 45 190 L 135 190 L 200 190 L 250 160" fill="none" stroke="#22c55e" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<path d="M 200 190 L 235 235" fill="none" stroke="#4ade80" stroke-width="3.8" stroke-linecap="round"/>' +

          '<!-- Violet Line (Line 6) -->' +
          '<path d="M 350 165 L 385 215 L 385 260 L 340 290 L 390 345 L 425 400 L 455 485" fill="none" stroke="#a855f7" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>' +

          '<!-- Magenta Line (Line 8) + Phase IV Extension (Deepali Chowk - Majlis Park) -->' +
          '<path d="M 115 265 L 155 280 L 195 360 L 295 392 L 400 398 L 510 340" fill="none" stroke="#d946ef" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<path d="M 150 92 L 220 92 L 290 88 L 320 112" fill="none" stroke="#e879f9" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>' +

          '<!-- Grey Line (Line 9) -->' +
          '<path d="M 40 305 L 110 300" fill="none" stroke="#9ca3af" stroke-width="4" stroke-linecap="round"/>' +

          '<!-- Airport Express (Orange Line) -->' +
          '<path d="M 340 215 L 255 310 L 160 355 L 70 335 L 48 365" fill="none" stroke="#f97316" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>' +

          '<!-- Noida Aqua Line (NMRC) -->' +
          '<path d="M 552 324 L 580 395 L 605 465" fill="none" stroke="#06b6d4" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<line x1="545" y1="310" x2="552" y2="324" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 2"/>' +

          '<!-- Gurugram Rapid Metro (RMGL) -->' +
          '<path d="M 248 455 L 195 455 L 195 495 L 255 495" fill="none" stroke="#14b8a6" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +

          '<!-- Clickable Major Interchange & Terminal Nodes -->' +
          '<g class="map-nodes">' +
            '<g class="map-node" data-map-station="Rithala"><circle cx="110" cy="120" r="5" fill="#ef4444"/><text x="72" y="114">Rithala</text></g>' +
            '<g class="map-node" data-map-station="Samaypur Badli"><circle cx="290" cy="55" r="5" fill="#eab308"/><text x="300" y="58">Samaypur Badli</text></g>' +
            '<g class="map-node" data-map-station="Deepali Chowk"><circle cx="150" cy="92" r="5" fill="#e879f9"/><text x="88" y="84">Deepali Chowk</text></g>' +
            '<g class="map-node" data-map-station="Majlis Park"><circle cx="320" cy="112" r="5.5" fill="#fff" stroke="#ec4899" stroke-width="2.5"/><text x="328" y="106">Majlis Park</text></g>' +
            '<g class="map-node" data-map-station="Maujpur-Babarpur"><circle cx="455" cy="110" r="5.5" fill="#fff" stroke="#ec4899" stroke-width="2.5"/><text x="462" y="108">Maujpur</text></g>' +
            '<g class="map-node" data-map-station="Shiv Vihar"><circle cx="505" cy="78" r="5" fill="#f472b6"/><text x="512" y="80">Shiv Vihar</text></g>' +
            '<g class="map-node" data-map-station="Shaheed Sthal (New Bus Adda)"><circle cx="560" cy="125" r="5" fill="#ef4444"/><text x="520" y="142">Shaheed Sthal</text></g>' +
            '<g class="map-node" data-map-station="Kashmere Gate"><circle cx="350" cy="165" r="6.5" fill="#fff" stroke="#3b82f6" stroke-width="2.5"/><text x="360" y="162" font-weight="700">Kashmere Gate</text></g>' +
            '<g class="map-node" data-map-station="Inderlok"><circle cx="250" cy="160" r="5.5" fill="#fff" stroke="#22c55e" stroke-width="2.5"/><text x="220" y="150">Inderlok</text></g>' +
            '<g class="map-node" data-map-station="Netaji Subhash Place"><circle cx="210" cy="140" r="5.5" fill="#fff" stroke="#ef4444" stroke-width="2.5"/><text x="150" y="134">NSP</text></g>' +
            '<g class="map-node" data-map-station="New Delhi"><circle cx="340" cy="215" r="6" fill="#fff" stroke="#f97316" stroke-width="2.5"/><text x="276" y="212">New Delhi</text></g>' +
            '<g class="map-node" data-map-station="Rajiv Chowk"><circle cx="340" cy="235" r="7" fill="#fff" stroke="#eab308" stroke-width="2.8"/><text x="350" y="232" font-weight="700">Rajiv Chowk</text></g>' +
            '<g class="map-node" data-map-station="Mandi House"><circle cx="385" cy="245" r="5.5" fill="#fff" stroke="#a855f7" stroke-width="2.5"/><text x="394" y="242">Mandi House</text></g>' +
            '<g class="map-node" data-map-station="Central Secretariat"><circle cx="340" cy="290" r="6" fill="#fff" stroke="#a855f7" stroke-width="2.5"/><text x="242" y="294">Central Sectt</text></g>' +
            '<g class="map-node" data-map-station="Rajouri Garden"><circle cx="190" cy="245" r="5.5" fill="#fff" stroke="#3b82f6" stroke-width="2.5"/><text x="115" y="240">Rajouri Gdn</text></g>' +
            '<g class="map-node" data-map-station="Janakpuri West"><circle cx="155" cy="280" r="5.5" fill="#fff" stroke="#d946ef" stroke-width="2.5"/><text x="72" y="274">Janakpuri W</text></g>' +
            '<g class="map-node" data-map-station="Dwarka Sector 21"><circle cx="70" cy="335" r="5.5" fill="#fff" stroke="#f97316" stroke-width="2.5"/><text x="12" y="348">Dwarka Sec 21</text></g>' +
            '<g class="map-node" data-map-station="Airport T3"><circle cx="160" cy="355" r="5" fill="#f97316"/><text x="110" y="370">IGI T3</text></g>' +
            '<g class="map-node" data-map-station="Dilli Haat INA"><circle cx="315" cy="365" r="5.5" fill="#fff" stroke="#ec4899" stroke-width="2.5"/><text x="268" y="360">INA</text></g>' +
            '<g class="map-node" data-map-station="Hauz Khas"><circle cx="295" cy="392" r="6" fill="#fff" stroke="#d946ef" stroke-width="2.5"/><text x="226" y="405">Hauz Khas</text></g>' +
            '<g class="map-node" data-map-station="Lajpat Nagar"><circle cx="390" cy="345" r="5.5" fill="#fff" stroke="#a855f7" stroke-width="2.5"/><text x="398" y="342">Lajpat Nagar</text></g>' +
            '<g class="map-node" data-map-station="Kalkaji Mandir"><circle cx="400" cy="398" r="5.5" fill="#fff" stroke="#d946ef" stroke-width="2.5"/><text x="330" y="414">Kalkaji Mandir</text></g>' +
            '<g class="map-node" data-map-station="Anand Vihar ISBT"><circle cx="510" cy="220" r="5.5" fill="#fff" stroke="#60a5fa" stroke-width="2.5"/><text x="518" y="216">Anand Vihar</text></g>' +
            '<g class="map-node" data-map-station="Vaishali"><circle cx="575" cy="205" r="5" fill="#60a5fa"/><text x="568" y="196">Vaishali</text></g>' +
            '<g class="map-node" data-map-station="Botanical Garden"><circle cx="510" cy="340" r="6" fill="#fff" stroke="#d946ef" stroke-width="2.5"/><text x="458" y="362">Botanical Gdn</text></g>' +
            '<g class="map-node" data-map-station="Sector 52 Noida"><circle cx="545" cy="310" r="5.5" fill="#fff" stroke="#3b82f6" stroke-width="2.5"/><text x="538" y="298">Sec 52 / 51</text></g>' +
            '<g class="map-node" data-map-station="Noida Electronic City"><circle cx="605" cy="310" r="5" fill="#3b82f6"/><text x="546" y="330">Noida Elec City</text></g>' +
            '<g class="map-node" data-map-station="Pari Chowk"><circle cx="595" cy="442" r="5" fill="#06b6d4"/><text x="526" y="446">Pari Chowk</text></g>' +
            '<g class="map-node" data-map-station="Raja Nahar Singh (Ballabhgarh)"><circle cx="455" cy="485" r="5" fill="#a855f7"/><text x="372" y="502">Ballabhgarh</text></g>' +
            '<g class="map-node" data-map-station="Sikanderpur"><circle cx="248" cy="455" r="5.5" fill="#fff" stroke="#14b8a6" stroke-width="2.5"/><text x="256" y="460">Sikanderpur</text></g>' +
            '<g class="map-node" data-map-station="Cyber City"><circle cx="195" cy="475" r="5" fill="#14b8a6"/><text x="128" y="478">Cyber City</text></g>' +
            '<g class="map-node" data-map-station="Millennium City Centre Gurugram"><circle cx="220" cy="485" r="5.5" fill="#eab308"/><text x="125" y="506">Millennium City Ctr</text></g>' +
          '</g>' +
        '</svg>';
    }

    function screenMetro(view, queryStr) {
      document.title = "Delhi Metro Map & Planner — Easy Track Now";
      var params = new URLSearchParams(queryStr || "");
      var rawFrom = params.get("from") || "";
      var rawTo = params.get("to") || "";
      var stations = allStations();

      var matchedFrom = matchStation(rawFrom);
      var matchedTo = matchStation(rawTo);

      view.innerHTML =
        '<div class="card">' +
          '<div class="row-between" style="margin-bottom:6px;">' +
            '<h1 style="font-size:1.15rem;">Delhi-NCR Metro Planner</h1>' +
            '<span class="badge b-live">303 STATIONS</span>' +
          '</div>' +
          '<p class="muted" style="margin-bottom:10px;">All operational DMRC corridors (including Phase IV Pink Ring &amp; Magenta Ext.), Noida Aqua Line &amp; Gurugram Rapid Metro.</p>' +
          '<div class="metro-map-actions">' +
            '<button type="button" id="toggleMetroMap" class="btn">Hide interactive map</button>' +
            '<a class="btn" href="https://new.delhimetrorail.com/en/network_map" target="_blank" rel="noopener noreferrer">Official DMRC Map PDF &#8599;</a>' +
          '</div>' +
          '<div id="metroMapWrap" class="metro-map-wrap">' +
            buildMetroMapSvg() +
            '<p class="muted" style="font-size:0.74rem;margin-top:6px;">Tap any hub on the map or any station below to fill From / To. Official DMRC map updated 22 Nov 2026.</p>' +
          '</div>' +
          '<form id="metroForm" style="margin-top:12px;">' +
            stationPickerHtml("mFrom", "From station") +
            stationPickerHtml("mTo", "To station") +
            '<button type="submit" class="btn btn-primary" style="width:100%;">Find route</button>' +
          '</form>' +
        '</div>' +
        '<div id="trip"></div>' +
        '<section class="card metro-network-card">' +
          '<div class="row-between">' +
            '<div><h2 style="font-size:1rem;margin-bottom:4px;">All Metro Lines &amp; Stations</h2><p class="muted">Tap any station chip to set your route.</p></div>' +
            '<span class="badge b-sched">' + Object.keys(METRO).length + ' CORRIDORS</span>' +
          '</div>' +
          '<input id="metroStationSearch" class="metro-search-input" type="search" placeholder="Search any station or line (e.g. Burari, Pari Chowk, Pink)..." aria-label="Find a metro station" />' +
          '<div id="metroLineDirectory" class="metro-line-directory"></div>' +
          '<p class="muted" style="font-size:0.74rem;margin-top:10px;">Network scope: 416 km / 303 stations (DMRC + NMRC Aqua + Gurugram Rapid Metro). Verify service alerts with official DMRC updates before travel.</p>' +
        '</section>';

      var pFrom = makeStationPicker("mFrom");
      var pTo = makeStationPicker("mTo");
      pFrom.set(matchedFrom || rawFrom);
      pTo.set(matchedTo || rawTo);
      // After choosing a starting station, jump straight to the destination search.
      pFrom.onPick(function () { if (!pTo.get()) pTo.input.focus(); });

      function pickStationIntoPlanner(station) {
        if (!station) return;
        var f = pFrom.get();
        var t = pTo.get();
        if (!f) pFrom.set(station);
        else if (!t && f !== station) pTo.set(station);
        else { pFrom.set(station); pTo.set(""); }
        pFrom.input.scrollIntoView({ behavior: "smooth", block: "center" });
      }

      var toggleMapBtn = document.getElementById("toggleMetroMap");
      var mapWrap = document.getElementById("metroMapWrap");
      if (toggleMapBtn && mapWrap) {
        toggleMapBtn.onclick = function () {
          var hidden = mapWrap.style.display === "none";
          mapWrap.style.display = hidden ? "" : "none";
          toggleMapBtn.textContent = hidden ? "Hide interactive map" : "Show interactive map";
        };
        mapWrap.addEventListener("click", function (ev) {
          var node = ev.target.closest("[data-map-station]");
          if (!node) return;
          pickStationIntoPlanner(node.getAttribute("data-map-station"));
        });
      }

      document.getElementById("metroForm").addEventListener("submit", function (e) {
        e.preventDefault();
        var f = pFrom.resolve() || pFrom.input.value.trim();
        var t = pTo.resolve() || pTo.input.value.trim();
        location.hash = "#/metro?from=" + encodeURIComponent(f) + "&to=" + encodeURIComponent(t);
      });

      var directoryEl = document.getElementById("metroLineDirectory");
      var searchEl = document.getElementById("metroStationSearch");

      function renderMetroDirectory(filter) {
        var term = normText(filter);
        var openAttr = term ? " open" : "";
        directoryEl.innerHTML = Object.keys(METRO).map(function (line, idx) {
          var meta = METRO[line];
          var hits = meta.stations.filter(function (station) {
            return !term || normText(station).indexOf(term) !== -1 || normText(line).indexOf(term) !== -1 || normText(meta.code).indexOf(term) !== -1;
          });
          if (!hits.length) return "";
          var isOpen = openAttr || (!term && idx < 2 ? " open" : "");
          return '<details class="metro-line-group"' + isOpen + '>' +
            '<summary>' +
              '<span class="metro-line-dot" style="background:' + esc(meta.color) + '"></span>' +
              '<strong>' + esc(line) + ' Line</strong>' +
              '<span class="muted">' + esc(meta.code || "") + ' &middot; ' + meta.stations.length + ' stns</span>' +
            '</summary>' +
            '<div class="metro-station-chips">' +
              hits.map(function (station) {
                return '<button type="button" class="metro-station-chip" data-station="' + esc(station) + '">' + esc(station) + '</button>';
              }).join("") +
            '</div>' +
          '</details>';
        }).join("") || '<p class="muted">No metro station matches that search.</p>';
      }

      renderMetroDirectory("");
      searchEl.addEventListener("input", function () { renderMetroDirectory(searchEl.value); });
      directoryEl.addEventListener("click", function (event) {
        var button = event.target.closest("button[data-station]");
        if (!button) return;
        pickStationIntoPlanner(button.getAttribute("data-station"));
      });

      var tripEl = document.getElementById("trip");

      if (!rawFrom && !rawTo) {
        tripEl.innerHTML = '<div class="card muted">Choose starting and destination stations (or tap hubs on the map above) to calculate stops and interchanges.</div>';
        return;
      }

      if (!matchedFrom || !matchedTo) {
        tripEl.innerHTML = '<div class="card muted">Pick both a valid starting and destination station.</div>';
        return;
      }

      if (matchedFrom === matchedTo) {
        tripEl.innerHTML = '<div class="card muted">Please pick two different stations.</div>';
        return;
      }

      var legs = planMetro(matchedFrom, matchedTo);
      if (!legs) {
        tripEl.innerHTML = '<div class="card muted">No metro route found between those stations.</div>';
        return;
      }

      var totalStops = legs.reduce(function (sum, l) { return sum + (l.stops.length - 1); }, 0);
      var changes = legs.length - 1;
      var summary = totalStops + (totalStops === 1 ? " stop, " : " stops, ") + changes + (changes === 1 ? " change" : " changes");

      var legsHtml = legs.map(function (leg) {
        var color = (METRO[leg.line] && METRO[leg.line].color) || "#94a3b8";
        return '<div style="margin-top:12px;">' +
          '<div class="row-between">' +
            '<span class="line-pill" style="background:' + esc(color) + ';">' + esc(leg.line) + ' Line</span>' +
            '<span class="muted">' + (leg.stops.length - 1) + ' stops</span>' +
          '</div>' +
          '<ul class="leg-stops" style="border-left-color:' + esc(color) + ';">' +
            leg.stops.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join("") +
          '</ul>' +
        '</div>';
      }).join("");

      tripEl.innerHTML =
        '<div class="card">' +
          '<div class="row-between">' +
            '<div><strong>' + esc(matchedFrom) + ' &rarr; ' + esc(matchedTo) + '</strong><div class="muted">' + esc(summary) + '</div></div>' +
            '<button type="button" id="saveTrip" class="btn">Save</button>' +
          '</div>' +
          legsHtml +
        '</div>';

      var saveBtn = document.getElementById("saveTrip");
      if (saveBtn) {
        saveBtn.onclick = function () {
          Store.saveItem({
            key: "metro:" + matchedFrom + ">" + matchedTo,
            label: matchedFrom + " to " + matchedTo,
            href: "#/metro?from=" + encodeURIComponent(matchedFrom) + "&to=" + encodeURIComponent(matchedTo)
          });
          saveBtn.textContent = "Saved";
        };
      }
    }

    function screenSaved(view) {
      document.title = "Saved — Easy Track Now";
      var items = Store.getSaved();

      if (!items.length) {
        view.innerHTML = '<div class="card"><h1 style="font-size:1.15rem;margin-bottom:6px;">Saved routes</h1><p class="muted">You have not saved any trains or metro trips yet.</p></div>';
        return;
      }

      var listHtml = items.map(function (item) {
        var href = (typeof item.href === "string" && item.href.startsWith("#")) ? item.href : "#/";
        var label = typeof item.label === "string" ? item.label : "Saved item";
        var key = typeof item.key === "string" ? item.key : "";
        return '<div class="card row-between">' +
          '<a href="' + esc(href) + '" style="flex:1;font-weight:600;">' + esc(label) + '</a>' +
          (key ? '<button type="button" class="btn" data-remove="' + esc(key) + '" style="padding:6px 10px;font-size:0.78rem;">Remove</button>' : '') +
          '</div>';
      }).join("");

      view.innerHTML = '<h1 class="section-title" style="margin-top:4px;">Saved routes</h1>' + listHtml;

      view.querySelectorAll("button[data-remove]").forEach(function (btn) {
        btn.onclick = function () {
          Store.removeSaved(btn.getAttribute("data-remove"));
          screenSaved(view);
        };
      });
    }

    function screenInfo(view) {
      document.title = "Info — Easy Track Now";
      view.innerHTML =
        '<div class="card">' +
          '<h1 style="font-size:1.15rem;margin-bottom:8px;">About Easy Track Now</h1>' +
          '<p class="muted" style="margin-bottom:10px;">Track trains, plan Delhi Metro interchanges, and keep your favorite routes handy even on slow connections.</p>' +
          '<p class="muted" style="margin-bottom:10px;"><strong>Status labels:</strong> LIVE labels are reserved for timestamped provider data. LAST UPDATED means the position report is older than ' + CONFIG.LIVE_MAX_MIN + ' minutes. Demo schedules are not live train positions.</p>' +
          '<p class="muted"><strong>Live train data:</strong> provided by RailRadar, an independent service that combines crowdsourced GPS from passengers on board. It can lag or be unavailable and is not affiliated with Indian Railways. Delhi-NCR Metro map &amp; planner updated for Dec 2026 (303 network stations).</p>' +
        '</div>';
    }

    /* =========================================================================
       9. Hash Router
       ========================================================================= */
    function highlightTab(tabName) {
      document.querySelectorAll(".tabs a").forEach(function (a) {
        if (a.getAttribute("data-tab") === tabName) {
          a.setAttribute("aria-current", "page");
        } else {
          a.removeAttribute("aria-current");
        }
      });
    }

    function route() {
      stopTrainRefresh();
      trainViewToken++;
      var view = document.getElementById("view");
      if (!view) return;
      window.scrollTo(0, 0);

      var rawHash = (location.hash || "#/").replace(/^#/, "");
      document.body.classList.toggle("is-home", rawHash === "/" || rawHash === "");
      var qIdx = rawHash.indexOf("?");
      var pathPart = qIdx >= 0 ? rawHash.slice(0, qIdx) : rawHash;
      var queryPart = qIdx >= 0 ? rawHash.slice(qIdx + 1) : "";

      if (pathPart === "/" || pathPart === "") {
        highlightTab("home");
        screenHome(view);
      } else if (pathPart.startsWith("/train/")) {
        var trainId = pathPart.slice("/train/".length);
        if (!trainId) {
          highlightTab("home");
          screenHome(view);
        } else {
          highlightTab("home");
          screenTrain(view, trainId);
        }
      } else if (pathPart === "/metro" || pathPart === "/metro/") {
        highlightTab("metro");
        screenMetro(view, queryPart);
      } else if (pathPart === "/saved") {
        highlightTab("saved");
        screenSaved(view);
      } else if (pathPart === "/info") {
        highlightTab("info");
        screenInfo(view);
      } else {
        // Fallback unknown routes to Home
        highlightTab("home");
        screenHome(view);
      }
    }

    window.addEventListener("hashchange", route);
    window.addEventListener("DOMContentLoaded", route);
    if (document.readyState !== "loading") {
      route();
    }
