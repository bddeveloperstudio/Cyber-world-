import { renderCtfTool } from "./tool-ctf.js";
import { renderInspectorTool } from "./tool-inspector.js";
import { renderPhishingTool } from "./tool-phishing.js";
import { renderRoadmapTool } from "./tool-roadmap.js";

const MODULES = {
  ctf: {
    badge: "ACTIVE MODULE: CTF LAB (GREEN)",
    title: "Interactive CTF & Security Challenge Lab",
    render: renderCtfTool
  },
  inspector: {
    badge: "ACTIVE MODULE: PASSWORD & HASH (BLUE)",
    title: "Web Security & Header Inspector",
    render: renderInspectorTool
  },
  phishing: {
    badge: "ACTIVE MODULE: PHISHING CHECK (CYAN)",
    title: "Cyber Threat & Phishing Awareness Simulator",
    render: renderPhishingTool
  },
  roadmap: {
    badge: "ACTIVE MODULE: CHEAT-SHEET (PURPLE)",
    title: "Cyber Security Roadmap & Cheat-Sheet Hub",
    render: renderRoadmapTool
  }
};

const mountEl = document.getElementById("toolMount");
const badgeEl = document.getElementById("activeModuleBadge");
const titleEl = document.getElementById("activeModuleTitle");
const tabButtons = Array.from(document.querySelectorAll(".ws-tab"));
const triggers = Array.from(document.querySelectorAll("[data-open-module]"));

function openModule(key, shouldScroll = false) {
  const mod = MODULES[key] || MODULES.ctf;
  if (badgeEl) badgeEl.textContent = mod.badge;
  if (titleEl) titleEl.textContent = mod.title;

  tabButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === key);
  });

  if (mountEl) {
    mountEl.innerHTML = "";
    mod.render(mountEl);
  }

  if (shouldScroll) {
    document.getElementById("workspace")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => openModule(btn.dataset.tab, false));
});

triggers.forEach((el) => {
  el.addEventListener("click", () => openModule(el.dataset.openModule, true));
});

openModule("ctf", false);