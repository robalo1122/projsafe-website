// Where the dashboard (Energy Command Center) runs.
// On your own computer it is http://localhost:8501; online it is the Streamlit Community Cloud address.
// Change this line if your app address is different.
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
