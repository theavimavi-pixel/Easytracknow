/* =========================================================================
   1. Global Configuration
   ========================================================================= */
var CONFIG = {
  API_BASE: window.location.origin, // Same-origin Cloudflare Pages Functions API
  SLOW_MS: 8000,      // Threshold before showing slow-response dialog
  REFRESH_MS: 60000,  // Train screen auto-refresh interval (paused while tab is hidden)
  LIVE_MAX_MIN: 10,   // LIVE data older than 10 min downgrades to LAST UPDATED
  EST_MAX_MIN: 120    // ESTIMATED data older than 2 h downgrades to LAST UPDATED
};

/* =========================================================================
   2. Auto-Injected Styles & 3-Second Adaptive Splash Screen
   ========================================================================= */
(function setupAppEnhancements() {
  var fontLink = document.createElement("link");
  fontLink.rel = "stylesheet";
  fontLink.href = "https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&display=swap";
  document.head.appendChild(fontLink);

  var style = document.createElement("style");
  style.id = "etn-custom-style";
  style.textContent = "" +
    /* Full-screen edge-to-edge white layout */
    "html, body {" +
    "  background: #ffffff !important; background-color: #ffffff !important; color: #0f172a !important;" +
    "  width: 100% !important; max-width: 100% !important; min-height: 100dvh !important;" +
    "  margin: 0 !important; padding: 0 !important; overflow-x: hidden !important;" +
    "}" +
    "main, #view, .app, .shell, .container {" +
    "  background: #ffffff !important; color: #0f172a !important;" +
    "  width: 100% !important; max-width: 100% !important; min-height: 100dvh !important;" +
    "  margin: 0 !important; border: none !important; box-shadow: none !important; box-sizing: border-box !important;" +
    "}" +
    "main, #view { padding: 12px 12px 80px !important; }" +
    "body.is-home main, body.is-home #view { padding: 0 !important; }" +
    ".home-panel {" +
    "  background: #ffffff !important; border: none !important; box-shadow: none !important; outline: none !important;" +
    "  width: 100% !important; max-width: 100% !important; min-height: 100dvh !important;" +
    "  display: flex !important; flex-direction: column !important; box-sizing: border-box !important;" +
    "  padding: 16px 14px 12px !important; margin: 0 !important;" +
    "}" +
    /* Cards, Boxes & Clear Borders */
    ".card, .card-link, .recent-card, .search-bar {" +
    "  background: #ffffff !important; color: #0f172a !important;" +
    "  border: 1.5px solid #cbd5e1 !important; border-radius: 14px !important; box-shadow: none !important;" +
    "}" +
    ".mode-tile { border-width: 1.5px !important; border-style: solid !important; }" +
    ".muted { color: #475569 !important; }" +
    ".search-bar input, .sp-input, .metro-search-input {" +
    "  color: #0f172a !important; background: #ffffff !important; border: 1.5px solid #cbd5e1 !important;" +
    "}" +
    ".search-bar input { background: transparent !important; border: none !important; }" +
    ".home-heading strong, .section-title, .recent-title strong, h1, h2, strong { color: #0f172a !important; }" +
    ".recent-card p { color: #475569 !important; }" +
    /* Metro Lines Accordion & Station Chips (White mode readable) */
    ".metro-line-group {" +
    "  background: #ffffff !important; color: #0f172a !important;" +
    "  border: 1.5px solid #cbd5e1 !important; border-radius: 12px !important; overflow: hidden !important;" +
    "}" +
    ".metro-line-group summary {" +
    "  background: #f8fafc !important; color: #0f172a !important;" +
    "}" +
    ".metro-line-group summary strong { color: #0f172a !important; }" +
    ".metro-line-group summary .muted { color: #475569 !important; }" +
    ".metro-station-chips { background: #ffffff !important; }" +
    ".metro-station-chip {" +
    "  background: #f1f5f9 !important; color: #0f172a !important;" +
    "  border: 1px solid #cbd5e1 !important; font-weight: 500 !important;" +
    "}" +
    ".metro-station-chip:active, .metro-station-chip:hover {" +
    "  background: #e0f2fe !important; color: #0369a1 !important; border-color: #7dd3fc !important;" +
    "}" +
    /* Train details, buttons & dropdown */
    ".meta-box, .notice, .stops li {" +
    "  background: #f8fafc !important; color: #0f172a !important; border-color: #cbd5e1 !important;" +
    "}" +
    ".btn { background: #f1f5f9 !important; color: #0f172a !important; border: 1.5px solid #cbd5e1 !important; }" +
    ".btn-primary { background: #2563eb !important; color: #ffffff !important; border-color: #2563eb !important; }" +
    ".sp-list {" +
    "  background: #ffffff !important; border: 1.5px solid #cbd5e1 !important;" +
    "  border-radius: 12px !important; box-shadow: 0 10px 25px rgba(15, 23, 42, 0.14) !important;" +
    "}" +
    ".sp-item { background: #ffffff !important; color: #0f172a !important; border-bottom: 1px solid #f1f5f9 !important; }" +
    ".sp-item .sp-name { color: #0f172a !important; font-weight: 500 !important; }" +
    ".sp-item.is-active, .sp-item:hover { background: #e0f2fe !important; color: #0369a1 !important; }" +
    ".sp-empty, .sp-more { background: #f8fafc !important; color: #475569 !important; }" +
    ".sp-clear { color: #475569 !important; }" +
    /* Bottom navigation bar always bright & visible */
    ".home-nav { margin-top: auto !important; background: #ffffff !important; border-top: 1.5px solid #cbd5e1 !important; padding-top: 10px !important; }" +
    ".tabs { background: #ffffff !important; border-top: 1.5px solid #cbd5e1 !important; }" +
    ".tabs a { opacity: 1 !important; }" +
    ".tabs a[data-tab='home'], .tabs a[data-tab='home'] svg { color: #0284c7 !important; stroke: #0284c7 !important; }" +
    ".tabs a[data-tab='metro'], .tabs a[data-tab='metro'] svg { color: #059669 !important; stroke: #059669 !important; }" +
    ".tabs a[data-tab='saved'], .tabs a[data-tab='saved'] svg { color: #d97706 !important; stroke: #d97706 !important; }" +
    ".tabs a[data-tab='info'], .tabs a[data-tab='info'] svg { color: #7c3aed !important; stroke: #7c3aed !important; }" +
    ".tabs svg, .home-nav svg { opacity: 1 !important; }" +
    /* Crisp high-contrast Map Zoom Buttons */
    ".etn-zoom-btn {" +
    "  width: 44px !important; height: 44px !important; min-width: 44px !important; min-height: 44px !important;" +
    "  border-radius: 10px !important; border: 1.5px solid rgba(255,255,255,0.35) !important;" +
    "  background: #111827 !important; color: #ffffff !important; padding: 0 !important; margin: 0 !important;" +
    "  display: flex !important; align-items: center !important; justify-content: center !important;" +
    "  cursor: pointer !important; box-shadow: 0 4px 14px rgba(0,0,0,0.55) !important; opacity: 1 !important;" +
    "}" +
    ".etn-zoom-btn:active { transform: scale(0.92); background: #2563eb !important; }" +
    ".etn-zoom-btn svg { display: block !important; stroke: #ffffff !important; }" +
    /* 3-Second Splash Screen (Light Mode) */
    ".app-splash-overlay {" +
    "  position: fixed; inset: 0; z-index: 999999; display: flex; align-items: center; justify-content: center;" +
    "  background: #ffffff !important;" +
    "  opacity: 1; visibility: visible; transition: opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1), visibility 0.6s;" +
    "}" +
    ".app-splash-overlay.fade-out { opacity: 0; visibility: hidden; pointer-events: none; }" +
    ".splash-box { text-align: center; padding: 20px; animation: splashZoom 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }" +
    ".splash-brand {" +
    "  font-family: 'Dancing Script', 'Brush Script MT', 'Segoe Script', cursive;" +
    "  font-size: 3.3rem; font-weight: 700; line-height: 1.15; margin-bottom: 12px;" +
    "  background: linear-gradient(135deg, #0f172a 0%, #0284c7 100%);" +
    "  -webkit-background-clip: text; -webkit-text-fill-color: transparent;" +
    "}" +
    ".splash-sub {" +
    "  font-family: system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;" +
    "  font-size: 0.95rem; font-weight: 600; color: #334155; letter-spacing: 0.4px;" +
    "  display: inline-flex; align-items: center; justify-content: center; gap: 6px; margin-bottom: 18px;" +
    "}" +
    ".splash-flag-sm { font-size: 1rem; line-height: 1; }" +
    ".splash-pulse-dots { display: flex; justify-content: center; gap: 7px; }" +
    ".splash-pulse-dots span { width: 6px; height: 6px; border-radius: 50%; background: #ff9933; animation: splashDot 1s infinite alternate; }" +
    ".splash-pulse-dots span:nth-child(2) { animation-delay: 0.2s; background: #0284c7; }" +
    ".splash-pulse-dots span:nth-child(3) { animation-delay: 0.4s; background: #138808; }" +
    /* 3-Second Splash Screen (Dark Mode Glow) */
    "@media (prefers-color-scheme: dark) {" +
    "  .app-splash-overlay {" +
    "    background: radial-gradient(circle at 50% 40%, rgba(56, 189, 248, 0.28) 0%, #090d14 70%) !important;" +
    "  }" +
    "  .splash-brand {" +
    "    background: none !important; -webkit-background-clip: initial !important;" +
    "    -webkit-text-fill-color: #ffffff !important; color: #ffffff !important;" +
    "    text-shadow: 0 0 18px rgba(56, 189, 248, 0.9), 0 0 36px rgba(14, 165, 233, 0.6) !important;" +
    "  }" +
    "  .splash-sub { color: #f8fafc !important; }" +
    "}" +
    "@keyframes splashZoom { 0% { transform: scale(0.9); opacity: 0; } 100% { transform: scale(1); opacity: 1; } }" +
    "@keyframes splashDot { 0% { transform: scale(0.6); opacity: 0.3; } 100% { transform: scale(1.3); opacity: 1; } }";
  document.head.appendChild(style);

  var overlay = document.createElement("div");
  overlay.id = "appSplash";
  overlay.className = "app-splash-overlay";
  overlay.innerHTML = "" +
    '<div class="splash-box">' +
      '<div class="splash-brand">EasyTrackNow</div>' +
      '<div class="splash-sub">Made in India <span class="splash-flag-sm">🇮🇳</span></div>' +
      '<div class="splash-pulse-dots"><span></span><span></span><span></span></div>' +
    '</div>';

  function attachSplash() {
    if (!document.body.contains(overlay)) {
      document.body.prepend(overlay);
    }
    setTimeout(function () {
      overlay.classList.add("fade-out");
      setTimeout(function () {
        if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      }, 650);
    }, 3000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", attachSplash);
  } else {
    attachSplash();
  }
})();

/* =========================================================================
   3. Delhi Metro Network Data & Demo Trains
   ========================================================================= */
var METRO = {
  "Red": {
    "color": "#ef4444",
    "code": "Line 1",
    "status": "Operational",
    "stations": [
      "Shaheed Sthal (New Bus Adda)", "Hindon River", "Arthala", "Mohan Nagar", "Shyam Park",
      "Major Mohit Sharma Rajendra Nagar", "Raj Bagh", "Shaheed Nagar", "Dilshad Garden",
      "Jhilmil", "Mansarovar Park", "Shahdara", "Welcome", "Seelampur", "Shastri Park",
      "Kashmere Gate", "Tis Hazari", "Pulbangash", "Pratap Nagar", "Shastri Nagar",
      "Inderlok", "Kanhaiya Nagar", "Keshav Puram", "Netaji Subhash Place", "Kohat Enclave",
      "Pitampura", "Rohini East", "Rohini West", "Rithala"
    ]
  },
  "Yellow": {
    "color": "#eab308",
    "code": "Line 2",
    "status": "Operational",
    "stations": [
      "Samaypur Badli", "Rohini Sector 18, 19", "Haiderpur Badli Mor", "Jahangirpuri",
      "Adarsh Nagar", "Azadpur", "Model Town", "Guru Tegh Bahadur Nagar", "Vishwavidyalaya",
      "Vidhan Sabha", "Civil Lines", "Kashmere Gate", "Chandni Chowk", "Chawri Bazar",
      "New Delhi", "Rajiv Chowk", "Patel Chowk", "Central Secretariat", "Udyog Bhawan",
      "Lok Kalyan Marg", "Jor Bagh", "Dilli Haat INA", "AIIMS", "Green Park", "Hauz Khas",
      "Malviya Nagar", "Saket", "Qutab Minar", "Chhatarpur", "Sultanpur", "Ghitorni",
      "Arjan Garh", "Guru Dronacharya", "Sikanderpur", "MG Road", "IFFCO Chowk",
      "Millennium City Centre Gurugram"
    ]
  },
  "Blue": {
    "color": "#3b82f6",
    "code": "Line 3",
    "status": "Operational",
    "stations": [
      "Dwarka Sector 21", "Dwarka Sector 8", "Dwarka Sector 9", "Dwarka Sector 10",
      "Dwarka Sector 11", "Dwarka Sector 12", "Dwarka Sector 13", "Dwarka Sector 14",
      "Dwarka", "Dwarka Mor", "Nawada", "Uttam Nagar West", "Uttam Nagar East",
      "Janakpuri West", "Janakpuri East", "Tilak Nagar", "Subhash Nagar", "Tagore Garden",
      "Rajouri Garden", "Ramesh Nagar", "Moti Nagar", "Kirti Nagar", "Shadipur",
      "Patel Nagar", "Rajendra Place", "Karol Bagh", "Jhandewalan", "Ramakrishna Ashram Marg",
      "Rajiv Chowk", "Barakhamba Road", "Mandi House", "Supreme Court", "Indraprastha",
      "Yamuna Bank", "Akshardham", "Mayur Vihar I", "Mayur Vihar Extension", "New Ashok Nagar",
      "Noida Sector 15", "Noida Sector 16", "Noida Sector 18", "Botanical Garden",
      "Golf Course", "Noida City Centre", "Sector 34 Noida", "Sector 52 Noida",
      "Sector 61 Noida", "Sector 59 Noida", "Sector 62 Noida", "Noida Electronic City"
    ]
  },
  "Blue Branch": {
    "color": "#60a5fa",
    "code": "Line 4",
    "status": "Operational",
    "stations": [
      "Yamuna Bank", "Laxmi Nagar", "Nirman Vihar", "Preet Vihar", "Karkarduma",
      "Anand Vihar ISBT", "Kaushambi", "Vaishali"
    ]
  },
  "Green": {
    "color": "#22c55e",
    "code": "Line 5",
    "status": "Operational",
    "stations": [
      "Inderlok", "Ashok Park Main", "Punjabi Bagh", "Punjabi Bagh West", "Shivaji Park",
      "Madipur", "Paschim Vihar East", "Paschim Vihar West", "Peeragarhi", "Udyog Nagar",
      "Maharaja Surajmal Stadium", "Nangloi", "Nangloi Railway Station", "Rajdhani Park",
      "Mundka", "Mundka Industrial Area (MIA)", "Ghevra", "Tikri Kalan", "Tikri Border",
      "Pandit Shree Ram Sharma", "Bahadurgarh City", "Brigadier Hoshiar Singh"
    ]
  },
  "Green Branch": {
    "color": "#4ade80",
    "code": "Line 5 Branch",
    "status": "Operational",
    "stations": [
      "Kirti Nagar", "Satguru Ram Singh Marg", "Ashok Park Main"
    ]
  },
  "Violet": {
    "color": "#a855f7",
    "code": "Line 6",
    "status": "Operational",
    "stations": [
      "Kashmere Gate", "Lal Quila", "Jama Masjid", "Delhi Gate", "ITO", "Mandi House",
      "Janpath", "Central Secretariat", "Khan Market", "JLN Stadium", "Jangpura",
      "Lajpat Nagar", "Moolchand", "Kailash Colony", "Nehru Place", "Kalkaji Mandir",
      "Govind Puri", "Harkesh Nagar Okhla", "Jasola Apollo", "Sarita Vihar", "Mohan Estate",
      "Tughlakabad Station", "Badarpur Border", "Sarai", "NHPC Chowk", "Mewala Maharajpur",
      "Sector 28", "Badkal Mor", "Old Faridabad", "Neelam Chowk Ajronda", "Bata Chowk",
      "Escorts Mujesar", "Sant Surdas (Sihi)", "Raja Nahar Singh (Ballabhgarh)"
    ]
  },
  "Pink": {
    "color": "#ec4899",
    "code": "Line 7 (Ring)",
    "circular": true,
    "status": "Operational · Phase IV Ring",
    "stations": [
      "Majlis Park", "Burari", "Jharoda Majra", "Jagatpur Village", "Soorghat",
      "Sonia Vihar", "Khajuri Khas", "Bhajanpura", "Yamuna Vihar", "Maujpur-Babarpur",
      "Jafrabad", "Welcome", "East Azad Nagar", "Krishna Nagar", "Karkarduma Court",
      "Karkarduma", "Anand Vihar ISBT", "I.P. Extension", "Mandawali West Vinod Nagar",
      "East Vinod Nagar Mayur Vihar II", "Trilokpuri Sanjay Lake", "Mayur Vihar Pocket I",
      "Mayur Vihar I", "Sarai Kale Khan Nizamuddin", "Ashram", "Vinobapuri",
      "Lajpat Nagar", "South Extension", "Dilli Haat INA", "Sarojini Nagar",
      "Bhikaji Cama Place", "Sir M. Vishweshwaraiah Moti Bagh", "Durgabai Deshmukh South Campus",
      "Delhi Cantt.", "Naraina Vihar", "Mayapuri", "Rajouri Garden", "ESI Basaidarapur",
      "Punjabi Bagh West", "Shakurpur", "Netaji Subhash Place", "Shalimar Bagh", "Azadpur"
    ]
  },
  "Pink Branch": {
    "color": "#f472b6",
    "code": "Line 7 Ext.",
    "status": "Operational",
    "stations": [
      "Maujpur-Babarpur", "Gokulpuri", "Johri Enclave", "Shiv Vihar"
    ]
  },
  "Magenta": {
    "color": "#d946ef",
    "code": "Line 8",
    "status": "Operational",
    "stations": [
      "Krishna Park Extension", "Janakpuri West", "Dabri Mor Janakpuri South",
      "Dashrathpuri", "Palam", "Sadar Bazar Cantonment", "Terminal 1 IGI Airport",
      "Shankar Vihar", "Vasant Vihar", "Munirka", "R.K. Puram", "IIT", "Hauz Khas",
      "Panchsheel Park", "Chirag Delhi", "Greater Kailash", "Nehru Enclave",
      "Kalkaji Mandir", "Okhla NSIC", "Sukhdev Vihar", "Jamia Millia Islamia",
      "Okhla Vihar", "Jasola Vihar Shaheen Bagh", "Kalindi Kunj", "Okhla Bird Sanctuary",
      "Botanical Garden"
    ]
  },
  "Magenta Extension": {
    "color": "#e879f9",
    "code": "Line 8 · Phase IV",
    "status": "Operational (Mar 2026)",
    "stations": [
      "Deepali Chowk", "Madhuban Chowk", "Uttari Pitampura-Prashant Vihar",
      "Haiderpur Village", "Haiderpur Badli Mor", "Bhalaswa", "Majlis Park"
    ]
  },
  "Grey": {
    "color": "#9ca3af",
    "code": "Line 9",
    "status": "Operational",
    "stations": [
      "Dwarka", "Nangli", "Najafgarh", "Dhansa Bus Stand"
    ]
  },
  "Airport Express": {
    "color": "#f97316",
    "code": "Orange Line",
    "status": "Operational",
    "stations": [
      "New Delhi", "Shivaji Stadium", "Dhaula Kuan", "Delhi Aerocity", "Airport T3",
      "Dwarka Sector 21", "Yashobhoomi Dwarka Sector 25"
    ]
  },
  "Aqua": {
    "color": "#06b6d4",
    "code": "NMRC Noida",
    "status": "Operational · NMRC",
    "stations": [
      "Noida Sector 51", "Noida Sector 50", "Noida Sector 76", "Noida Sector 101",
      "Noida Sector 81", "NSEZ", "Noida Sector 83", "Noida Sector 137", "Noida Sector 142",
      "Noida Sector 143", "Noida Sector 144", "Noida Sector 145", "Noida Sector 146",
      "Noida Sector 147", "Noida Sector 148", "Knowledge Park II", "Pari Chowk",
      "Alpha 1", "Delta 1", "GNIDA Office", "Depot Station"
    ]
  },
  "Rapid Metro": {
    "color": "#14b8a6",
    "code": "RMGL Gurugram",
    "status": "Operational · Gurugram",
    "stations": [
      "Sector 55-56", "Sector 54 Chowk", "Sector 53-54", "Sector 42-43", "Phase 1",
      "Sikanderpur", "Phase 2", "Belvedere Towers", "Cyber City", "Moulsari Avenue", "Phase 3"
    ]
  }
};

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
   4. Utility Helpers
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

function checkFreshness(raw) {
  var out = Object.assign({}, raw && typeof raw === "object" ? raw : {});
  var allowed = { LIVE: true, ESTIMATED: true, SCHEDULED: true, "LAST UPDATED": true, "DATA UNAVAILABLE": true };

  if (!out.status || !allowed[out.status]) {
    out.status = "DATA UNAVAILABLE";
    return out;
  }
  if (out.status === "SCHEDULED" || out.status === "DATA UNAVAILABLE") return out;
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
   5. Metro Station Picker & Graph Solver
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
    try { input.select(); } catch (e) {}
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

function planMetro(fromName, toName) {
  var start = matchStation(fromName);
  var end = matchStation(toName);
  if (!start || !end || start === end) return null;

  var TRANSFER_COST = 4;
  var lineNames = Object.keys(METRO);
  var stationLines = Object.create(null);

  lineNames.forEach(function (line) {
    METRO[line].stations.forEach(function (st) {
      if (!stationLines[st]) stationLines[st] = [];
      stationLines[st].push(line);
    });
  });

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

  var path = [];
  var walk = bestEndKey;
  while (walk) {
    var parts = walk.split("||");
    path.push({ line: parts[0], station: parts[1] });
    walk = prev[walk];
  }
  path.reverse();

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

  legs = legs.filter(function (l) { return l.stops.length >= 2; });
  return legs.length ? legs : null;
}

/* =========================================================================
   6. LocalStorage Store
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
    } catch (_) {}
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
   7. Backend API Client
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
    return false;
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
        if (route === null) return null;
        if (route === undefined) {
          if (status && status.error === "TRAIN_NOT_FOUND") return null;
          route = { id: id, name: "Train " + id, stops: [] };
        }
        return { route: route, status: status };
      });
    });
  }
};

/* =========================================================================
   8. In-Memory UI State
   ========================================================================= */
var State = {
  lastQuery: "",
  lastResultsHtml: "",
  mode: null
};

/* =========================================================================
   9. Screen: Home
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
      '<div class="home-heading">' +
        '<strong>Easy Track Now</strong>' +
        '<a class="home-bell" href="#/info" aria-label="Notifications" style="color:#f59e0b;background:rgba(245,158,11,0.12);border:1.5px solid rgba(245,158,11,0.35);padding:6px;border-radius:10px;display:inline-flex;align-items:center;justify-content:center;">' +
          '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M10 21h4"/></svg>' +
        '</a>' +
      '</div>' +

      '<form id="searchForm" class="search-bar" autocomplete="off">' +
        '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0284c7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>' +
        '<input id="q" type="search" placeholder="Search train, bus, metro, flight..." value="' + esc(State.lastQuery) + '" aria-label="Search transport" />' +
        '<button id="go" type="submit" class="search-submit" aria-label="Search"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m5 12 14 0M13 6l6 6-6 6"/></svg></button>' +
      '</form>' +

      '<div class="mode-grid">' +
        '<!-- Train Icon: Split windshield -->' +
        '<button type="button" class="mode-tile" data-mode="train" style="background:rgba(14,165,233,0.1);border-color:rgba(14,165,233,0.35);">' +
          '<div style="color:#0284c7;display:flex;align-items:center;justify-content:center;margin-bottom:4px;">' +
            '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">' +
              '<rect x="5" y="3" width="14" height="15" rx="3.5"/>' +
              '<path d="M5 10h14M12 3v7M8.5 14.5h.01M15.5 14.5h.01M8 18l-2 4m10-4 2 4M7 20h10"/>' +
            '</svg>' +
          '</div>' +
          '<span style="color:#0369a1;font-weight:600;">Train</span>' +
        '</button>' +

        '<button type="button" class="mode-tile" data-mode="bus" style="background:rgba(245,158,11,0.1);border-color:rgba(245,158,11,0.35);">' +
          '<div style="color:#d97706;display:flex;align-items:center;justify-content:center;margin-bottom:4px;">' +
            '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="16" rx="3"/><path d="M3 10h18M7 19v2m10-2v2M7 14h.01M17 14h.01"/><path d="M7 6h10"/></svg>' +
          '</div>' +
          '<span style="color:#b45309;font-weight:600;">Bus</span>' +
        '</button>' +

        '<!-- Metro Icon: Same shape as Train, single windshield (no center division) -->' +
        '<a class="mode-tile" href="#/metro" style="background:rgba(16,185,129,0.1);border-color:rgba(16,185,129,0.35);text-decoration:none;">' +
          '<div style="color:#059669;display:flex;align-items:center;justify-content:center;margin-bottom:4px;">' +
            '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">' +
              '<rect x="5" y="3" width="14" height="15" rx="3.5"/>' +
              '<path d="M5 10h14M8.5 14.5h.01M15.5 14.5h.01M8 18l-2 4m10-4 2 4M7 20h10"/>' +
            '</svg>' +
          '</div>' +
          '<span style="color:#047857;font-weight:600;">Metro</span>' +
        '</a>' +

        '<button type="button" class="mode-tile" data-mode="flight" style="background:rgba(139,92,246,0.1);border-color:rgba(139,92,246,0.35);">' +
          '<div style="color:#7c3aed;display:flex;align-items:center;justify-content:center;margin-bottom:4px;">' +
            '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="m2 16 8-4-5-8 2-1 8 7 5-2c2-1 3 1 1 3l-7 5-2 6-2 1v-6l-6 1z"/></svg>' +
          '</div>' +
          '<span style="color:#6d28d9;font-weight:600;">Flight</span>' +
        '</button>' +
      '</div>' +

      '<div id="results">' + (State.lastResultsHtml || '') + '</div>' +
      '<h2 class="section-title">Recent searches</h2>' +
      '<div id="recents"></div>' +

      '<a class="recent-card" href="#/metro">' +
        '<div class="recent-title">' +
          '<span class="recent-icon" style="color:#059669;background:rgba(16,185,129,0.12);padding:6px;border-radius:8px;display:inline-flex;">' +
            '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>' +
          '</span>' +
          '<strong>Nearby transport</strong>' +
        '</div>' +
        '<p>Nearby stations, stops and transport services</p>' +
      '</a>' +

      '<p id="modeNote" class="home-disclaimer">&nbsp;</p>' +

      '<nav class="home-nav" aria-label="Home navigation">' +
        '<a href="#/" aria-label="Home" style="color:#0284c7;"><svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2"><path d="M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg></a>' +
        '<a href="#/metro" aria-label="Map" style="color:#059669;"><svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2"><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15"/></svg></a>' +
        '<a href="#/saved" aria-label="Saved" style="color:#d97706;"><svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg></a>' +
        '<a href="#/info" aria-label="Profile" style="color:#7c3aed;"><svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg></a>' +
      '</nav>' +
    '</section>';

  var TRAIN_ICON = '<span class="recent-icon" style="color:#0284c7;background:rgba(14,165,233,0.12);padding:6px;border-radius:8px;display:inline-flex;"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="15" rx="3.5"/><path d="M5 10h14M12 3v7M8.5 14.5h.01M15.5 14.5h.01M8 18l-2 4m10-4 2 4"/></svg></span>';
  var DEMO_RECENT_CARD = '<a class="recent-card" href="#/train/90001"><div class="recent-title">' + TRAIN_ICON + '<strong>Train running status</strong><span class="badge b-sched">SCHEDULED</span></div><p>Current status · Next station · Delay · Route</p></a>';

  function paintHome() {
    var note = document.getElementById("modeNote");
    var rec = document.getElementById("recents");
    if (!note || !rec) return;
    note.innerHTML = "Your trusted partner for tracking.<br>ANYTIME, ANYWHERE, ANYTHING.";

    var recents = Store.getRecent().filter(function (r) {
      return r && typeof r.href === "string" && r.href.indexOf("#") === 0 && typeof r.label === "string";
    });
    if (recents.length) {
      rec.innerHTML = recents.slice(0, 3).map(function (r) {
        return '<a class="recent-card" href="' + esc(r.href) + '"><div class="recent-title">' + TRAIN_ICON +
          '<strong>' + esc(r.label) + '</strong></div><p>Tap to see the latest running status</p></a>';
      }).join("");
    } else if (State.mode === "LIVE") {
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

/* =========================================================================
   10. Screen: Train Status
   ========================================================================= */
var trainRefreshTimer = null;
var trainVisHandler = null;
var trainViewToken = 0;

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

function buildStopRows(route, st) {
  if (st && Array.isArray(st.stops) && st.stops.length) {
    return st.stops.map(function (s) {
      var useArr = !!(s.scheduled_arrival || s.actual_arrival);
      var schedIso = useArr ? s.scheduled_arrival : s.scheduled_departure;
      var actualIso = useArr ? s.actual_arrival : s.actual_departure;
      var delay = useArr ? s.delay_arrival : s.delay_departure;
      if (!isNum(delay)) delay = null;
      var actual = actualIso ? fmtIst(actualIso) : "";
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

  var current = null;
  var busy = false;
  var refreshErr = "";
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
      '</div>';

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
    if (!s || s.source !== "railradar" || s.error) return false;
    return s.run_status !== "completed" && s.run_status !== "cancelled";
  }

  function startAutoRefresh() {
    stopTrainRefresh();
    if (!active() || !shouldAutoRefresh()) return;
    trainRefreshTimer = setInterval(function () {
      if (!active()) { stopTrainRefresh(); return; }
      if (document.hidden) return;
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

/* =========================================================================
   11. Touch Pinch-to-Zoom & Drag Engine for Metro Map
   ========================================================================= */
function initMetroZoomViewer(containerId, layerId) {
  var container = document.getElementById(containerId);
  var layer = document.getElementById(layerId);
  if (!container || !layer) return;

  var scale = 1;
  var minScale = 0.8;
  var maxScale = 6;
  var pointX = 0;
  var pointY = 0;
  var startX = 0;
  var startY = 0;
  var isPanning = false;
  var initialPinchDist = null;
  var initialScale = 1;

  function updateTransform() {
    layer.style.transform = "translate(" + pointX + "px, " + pointY + "px) scale(" + scale + ")";
  }

  function getTouchDist(touches) {
    var dx = touches[0].clientX - touches[1].clientX;
    var dy = touches[0].clientY - touches[1].clientY;
    return Math.hypot(dx, dy);
  }

  container.addEventListener("touchstart", function (e) {
    if (e.touches.length === 1) {
      isPanning = true;
      initialPinchDist = null;
      startX = e.touches[0].clientX - pointX;
      startY = e.touches[0].clientY - pointY;
    } else if (e.touches.length === 2) {
      isPanning = false;
      initialPinchDist = getTouchDist(e.touches);
      initialScale = scale;
    }
  }, { passive: false });

  container.addEventListener("touchmove", function (e) {
    e.preventDefault();
    if (e.touches.length === 1 && isPanning) {
      pointX = e.touches[0].clientX - startX;
      pointY = e.touches[0].clientY - startY;
      updateTransform();
    } else if (e.touches.length === 2 && initialPinchDist) {
      var curDist = getTouchDist(e.touches);
      var ratio = curDist / initialPinchDist;
      scale = Math.min(Math.max(minScale, initialScale * ratio), maxScale);
      updateTransform();
    }
  }, { passive: false });

  container.addEventListener("touchend", function (e) {
    if (e.touches.length < 2) initialPinchDist = null;
    if (e.touches.length === 1) {
      isPanning = true;
      startX = e.touches[0].clientX - pointX;
      startY = e.touches[0].clientY - pointY;
    } else if (e.touches.length === 0) {
      isPanning = false;
    }
  });

  container.addEventListener("mousedown", function (e) {
    isPanning = true;
    startX = e.clientX - pointX;
    startY = e.clientY - pointY;
  });

  window.addEventListener("mousemove", function (e) {
    if (!isPanning) return;
    pointX = e.clientX - startX;
    pointY = e.clientY - startY;
    updateTransform();
  });

  window.addEventListener("mouseup", function () {
    isPanning = false;
  });

  container.addEventListener("wheel", function (e) {
    e.preventDefault();
    var delta = e.deltaY * -0.002;
    scale = Math.min(Math.max(minScale, scale + delta), maxScale);
    updateTransform();
  }, { passive: false });

  var inBtn = document.getElementById("zoomIn");
  var outBtn = document.getElementById("zoomOut");
  var resetBtn = document.getElementById("zoomReset");

  if (inBtn) {
    inBtn.onclick = function () {
      scale = Math.min(scale + 0.5, maxScale);
      updateTransform();
    };
  }
  if (outBtn) {
    outBtn.onclick = function () {
      scale = Math.max(scale - 0.5, minScale);
      if (scale <= 1) { pointX = 0; pointY = 0; }
      updateTransform();
    };
  }
  if (resetBtn) {
    resetBtn.onclick = function () {
      scale = 1;
      pointX = 0;
      pointY = 0;
      updateTransform();
    };
  }
}

/* =========================================================================
   12. Screen: Dedicated Fullscreen Metro Map Page (#/metro-map)
   ========================================================================= */
function screenMetroMap(view) {
  document.title = "Delhi Metro Full Map — Easy Track Now";

  view.innerHTML =
    '<div class="row-between" style="margin-bottom:10px;">' +
      '<a href="#/metro" class="btn" style="padding:6px 12px;">&larr; Back</a>' +
      '<strong style="font-size:1rem;">Delhi Metro Network Map</strong>' +
    '</div>' +
    '<div id="metroViewerBox" style="position:relative;width:100%;height:calc(100vh - 150px);min-height:480px;background:#0d1016;border-radius:14px;overflow:hidden;touch-action:none;user-select:none;">' +
      '<div style="width:100%;height:100%;cursor:grab;position:relative;overflow:hidden;">' +
        '<div id="metroZoomLayer" style="position:absolute;top:0;left:0;width:100%;height:100%;transform-origin:center center;display:flex;align-items:center;justify-content:center;">' +
          '<img src="assets/dmrc-map-official.png" alt="DMRC Delhi Metro Network Map" style="width:100%;height:auto;max-width:none;display:block;pointer-events:none;" />' +
        '</div>' +
      '</div>' +
      '<div style="position:absolute;right:12px;bottom:14px;display:flex;flex-direction:column;gap:10px;z-index:20;">' +
        '<button type="button" id="zoomIn" class="etn-zoom-btn" aria-label="Zoom in">' +
          '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>' +
        '</button>' +
        '<button type="button" id="zoomOut" class="etn-zoom-btn" aria-label="Zoom out">' +
          '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"><path d="M5 12h14"/></svg>' +
        '</button>' +
        '<button type="button" id="zoomReset" class="etn-zoom-btn" aria-label="Reset zoom">' +
          '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>' +
        '</button>' +
      '</div>' +
    '</div>' +
    '<p class="muted" style="font-size:0.78rem;text-align:center;margin-top:8px;">Use 2 fingers to zoom in/out and 1 finger to move the map.</p>';

  initMetroZoomViewer("metroViewerBox", "metroZoomLayer");
}

/* =========================================================================
   13. Screen: Metro Planner
   ========================================================================= */
function screenMetro(view, queryStr) {
  document.title = "Delhi Metro Map & Planner — Easy Track Now";
  var params = new URLSearchParams(queryStr || "");
  var rawFrom = params.get("from") || "";
  var rawTo = params.get("to") || "";

  var matchedFrom = matchStation(rawFrom);
  var matchedTo = matchStation(rawTo);

  view.innerHTML =
    '<div class="card">' +
      '<div class="row-between" style="margin-bottom:6px;">' +
        '<h1 style="font-size:1.15rem;">Delhi-NCR Metro Planner</h1>' +
        '<span class="badge b-live">303 STATIONS</span>' +
      '</div>' +
      '<p class="muted" style="margin-bottom:12px;">Plan routes across all DMRC lines, Noida Aqua Line &amp; Gurugram Rapid Metro.</p>' +

      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">' +
        '<a href="#/metro-map" class="btn btn-primary" style="flex:1;text-align:center;">Open Metro Map &rarr;</a>' +
      '</div>' +

      '<form id="metroForm">' +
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
      '<p class="muted" style="font-size:0.74rem;margin-top:10px;">Network scope: 416 km / 303 stations (DMRC + NMRC Aqua + Gurugram Rapid Metro).</p>' +
    '</section>';

  var pFrom = makeStationPicker("mFrom");
  var pTo = makeStationPicker("mTo");
  pFrom.set(matchedFrom || rawFrom);
  pTo.set(matchedTo || rawTo);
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
    tripEl.innerHTML = '<div class="card muted">Choose starting and destination stations to calculate stops and interchanges.</div>';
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

/* =========================================================================
   14. Screen: Saved & Info
   ========================================================================= */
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
      '<p class="muted"><strong>Status labels:</strong> LIVE labels are reserved for timestamped provider data. LAST UPDATED means the position report is older than ' + CONFIG.LIVE_MAX_MIN + ' minutes. Demo schedules are not live train positions.</p>' +
    '</div>';
}

/* =========================================================================
   15. Hash Router & Startup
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
  } else if (pathPart === "/metro-map") {
    highlightTab("metro");
    screenMetroMap(view);
  } else if (pathPart === "/saved") {
    highlightTab("saved");
    screenSaved(view);
  } else if (pathPart === "/info") {
    highlightTab("info");
    screenInfo(view);
  } else {
    highlightTab("home");
    screenHome(view);
  }
}

window.addEventListener("hashchange", route);
window.addEventListener("DOMContentLoaded", route);
if (document.readyState !== "loading") {
  route();
}
