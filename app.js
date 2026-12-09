import { db, collection, doc, onSnapshot, query, orderBy } from "./firebase-config.js";

const navEl = document.getElementById("dynamicNav");
const homeEl = document.getElementById("homePage");
const customViewEl = document.getElementById("customPageView");

let customPages = [];

function renderNav() {
  navEl.innerHTML = `<button class="nav-btn active" data-page="home">Dashboard</button>`;
  customPages.forEach((pg) => {
    const btn = document.createElement("button");
    btn.className = "nav-btn";
    btn.dataset.page = pg.id;
    btn.textContent = pg.title;
    navEl.appendChild(btn);
  });

  navEl.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => openPage(btn.dataset.page));
  });
}

function openPage(pageId) {
  navEl.querySelectorAll(".nav-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.page === pageId);
  });

  if (pageId === "home") {
    homeEl.style.display = "block";
    customViewEl.style.display = "none";
    return;
  }

  const found = customPages.find((p) => p.id === pageId);
  if (!found) return;

  homeEl.style.display = "none";
  customViewEl.style.display = "block";
  customViewEl.innerHTML = `
    <div class="card">
      <h2>${escapeText(found.title)}</h2>
      <div style="margin-top: 12px;">${found.htmlCode || ""}</div>
    </div>
  `;

  if (found.cssCode) {
    const styleTag = document.createElement("style");
    styleTag.textContent = found.cssCode;
    customViewEl.appendChild(styleTag);
  }

  if (found.jsCode) {
    try {
      const runCustom = new Function(found.jsCode);
      runCustom();
    } catch (err) {
      console.error("Custom page script error:", err);
    }
  }
}

function escapeText(str = "") {
  return String(str).replace(/[&<>"']/g, (m) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[m]));
}

// 1. AdSense & Site Settings
onSnapshot(doc(db, "site_settings", "config"), (snap) => {
  if (!snap.exists()) return;
  const data = snap.data();
  const topSlot = document.getElementById("bodyAdsenseTop");
  const botSlot = document.getElementById("bodyAdsenseBottom");
  if (data.adsenseCode) {
    topSlot.innerHTML = data.adsenseCode;
    botSlot.innerHTML = data.adsenseCode;
  } else {
    topSlot.innerHTML = "";
    botSlot.innerHTML = "";
  }
});

// 2. Approved Repository Files -> Target Zones
onSnapshot(query(collection(db, "repo_files"), orderBy("createdAt", "desc")), (snap) => {
  const labZone = document.getElementById("target-lab-zone");
  const toolsZone = document.getElementById("target-tools-zone");
  labZone.innerHTML = "";
  toolsZone.innerHTML = "";

  let approvedCount = 0;
  snap.forEach((docSnap) => {
    const f = docSnap.data();
    if (!f.approved) return;
    approvedCount++;

    const itemHtml = `
      <div style="padding: 8px; border-bottom: 1px solid rgba(148,163,184,0.12);">
        <strong style="color: var(--cyan);">${escapeText(f.fileName)}</strong>
        <div class="muted">Zone: ${escapeText(f.targetZone)} • ${escapeText(f.notes || "")}</div>
        ${f.embedHtml ? `<div style="margin-top: 6px;">${f.embedHtml}</div>` : ""}
      </div>
    `;

    if (f.targetZone === "target-tools-zone") {
      toolsZone.innerHTML += itemHtml;
    } else {
      labZone.innerHTML += itemHtml;
    }
  });

  document.getElementById("approvedCount").textContent = String(approvedCount);
});

// 3. Custom Pages & Tools
onSnapshot(query(collection(db, "custom_pages"), orderBy("createdAt", "asc")), (snap) => {
  customPages = [];
  snap.forEach((d) => customPages.push({ id: d.id, ...d.data() }));
  document.getElementById("customPageCount").textContent = String(customPages.length);
  renderNav();
});