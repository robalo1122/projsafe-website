// Where the dashboard (Energy Command Center) runs.
// On your own computer it is http://localhost:8501; online it is the address below.
const ONLINE_DASHBOARD = "https://projsafe.streamlit.app";
const local = location.protocol === "file:" || ["localhost", "127.0.0.1"].includes(location.hostname);
const DASHBOARD_URL = local ? "http://localhost:8501" : ONLINE_DASHBOARD;

document.querySelectorAll("#yr").forEach(e => e.textContent = new Date().getFullYear());
const go = document.getElementById("go");
if (go) {
  go.href = DASHBOARD_URL;
  // Send people straight on to the sign-in screen.
  setTimeout(() => { window.location.href = DASHBOARD_URL; }, 1500);
}

// Cookie notice: only essential cookies are used. The choice is remembered for 12 months.
const KEY = "ps_cookie_choice";
function readChoice() {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || "null");
    return v && v.until > Date.now() ? v.choice : null;
  } catch (e) { return null; }
}
function psCookie(choice) {
  try { localStorage.setItem(KEY, JSON.stringify({ choice, until: Date.now() + 365 * 864e5 })); } catch (e) {}
  const b = document.getElementById("cookie");
  if (b) b.classList.remove("show");
}
window.psCookie = psCookie;
const ck = document.getElementById("ck-analytics");
if (ck) ck.checked = readChoice() === "all";
if (!readChoice() && !location.pathname.endsWith("cookies.html")) {
  const b = document.getElementById("cookie");
  if (b) b.classList.add("show");
}
