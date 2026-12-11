import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getFirestore, doc, onSnapshot } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "YOUR_FIREBASE_API_KEY",
  authDomain: "js-signalcraft.firebaseapp.com",
  projectId: "js-signalcraft",
  storageBucket: "js-signalcraft.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const scriptEl = document.currentScript || document.querySelector('script[src*="jssc-connector.js"]');
const siteId = scriptEl?.dataset?.siteId || "signalcraft-security-lab";

const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
const db = getFirestore(app);

function applyRemoteConfig(data = {}) {
  const bannerEl = document.getElementById("jssc-remote-banner");
  const statusEl = document.getElementById("jssc-remote-status");

  if (bannerEl) {
    if (data.notice && data.notice.trim()) {
      bannerEl.style.display = "block";
      bannerEl.style.padding = "10px 16px";
      bannerEl.style.textAlign = "center";
      bannerEl.style.fontSize = "0.88rem";
      bannerEl.style.fontWeight = "600";
      bannerEl.style.background = data.status === "maintenance" ? "#7c2d12" : "#0f3d3e";
      bannerEl.style.color = "#f8fafc";
      bannerEl.style.borderBottom = "1px solid rgba(255,255,255,0.14)";
      bannerEl.textContent = data.notice.trim();
    } else {
      bannerEl.style.display = "none";
      bannerEl.textContent = "";
    }
  }

  if (statusEl) {
    const mode = data.status === "maintenance" ? "Maintenance Mode" : "Live & Connected";
    statusEl.textContent = `JS SignalCraft • Owner: Zakir • Admin Link: ${mode}`;
  }

  document.body.dataset.jsscStatus = data.status || "active";
}

onSnapshot(
  doc(db, "jssc_sites", siteId),
  (snap) => applyRemoteConfig(snap.exists() ? snap.data() : { status: "active" }),
  () => {
    const statusEl = document.getElementById("jssc-remote-status");
    if (statusEl) {
      statusEl.textContent = "JS SignalCraft • Owner: Zakir • Sandbox Ready";
    }
  }
);