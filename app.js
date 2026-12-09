import {
  enterCyberWorld,
  watchAuthUser,
  logoutCyberWorld,
  updateUserProgress,
  watchGatewayConfig,
  publishCodePost,
  watchCodePosts,
  sendCyberMessage,
  watchCyberMessages
} from "./firebase.js";
import { htmlZone } from "./zone-html.js";
import { cssZone } from "./zone-css.js";
import { jsZone } from "./zone-js.js";
import { pythonZone } from "./zone-python.js";
import { techZone } from "./zone-tech.js";
import { hackingZone } from "./zone-hacking.js";
import { questionsQ1 } from "./questions-q1.js";
import { questionsQ2 } from "./questions-q2.js";
import { questionsQ3 } from "./questions-q3.js";
import { questionsQ4 } from "./questions-q4.js";
import {
  escapeHtml,
  getRankTitle,
  enableAntiCopyGuards,
  startMatrixBackground
} from "./ui-security.js";
import { openLevelQuiz } from "./quiz-engine.js";
import { createMilestoneController } from "./milestone-lock.js";

const ZONES = {
  html: htmlZone,
  css: cssZone,
  js: jsZone,
  python: pythonZone,
  tech: techZone,
  hacking: hackingZone
};

const ALL_QUESTIONS = [
  ...questionsQ1,
  ...questionsQ2,
  ...questionsQ3,
  ...questionsQ4
];

const state = {
  user: null,
  level: 1,
  unlockedAdvance: false,
  usedQuestionIds: [],
  completedMilestones: [],
  terminalLocked: false,
  activeZone: "html",
  activeFriend: "",
  allMessages: [],
  gateway: {
    paymentEnabled: true,
    activeGateway: "Gateway",
    accounts: [],
    adUrl: "",
    adCode: ""
  }
};

enableAntiCopyGuards();
startMatrixBackground("matrixBg", "toggleMatrix");

const milestoneCtrl = createMilestoneController({
  getState: () => state,
  onSaveMilestone: async ({ tag, codeVal, completedMilestones }) => {
    if (!state.user) return;
    await publishCodePost({
      author: state.user.codeName,
      title: `Milestone Build (${tag})`,
      language: state.activeZone,
      code: codeVal
    });
    await updateUserProgress(state.user.uid, { completedMilestones });
  },
  onHudRefresh: () => updateLevelHud()
});
milestoneCtrl.bindMilestoneEvents();

function updateLevelHud() {
  document.getElementById("levelStatus").textContent =
    `লেভেল: ${state.level} / 50 | পরীক্ষা: ৫টির মধ্যে ৩টি পাস করলে পরের লেভেল (ফেল করলে পিছিয়ে যাবেন)`;
  document.getElementById("badgeRank").textContent = `Rank: ${getRankTitle(state.level)}`;
  milestoneCtrl.renderMilestonePanel();
}

function renderZone(zoneKey, lvl = 1) {
  state.activeZone = ZONES[zoneKey] ? zoneKey : "html";
  const zone = ZONES[state.activeZone];
  const box = document.getElementById("zoneDisplay");
  if (!zone || !box) return;

  const data = zone.getLevelContent(lvl);
  const bulletsHtml = Array.isArray(data.bullets)
    ? `<ul style="margin:8px 0 12px 18px;">${data.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`
    : "";

  const toolsHtml = Array.isArray(data.tools)
    ? `<div style="margin-top:10px;">
        ${data.tools
          .map(
            (t) => `<div class="post-card">
              <strong>${escapeHtml(t.name)}</strong> — ${escapeHtml(t.desc)}<br/>
              <code>${escapeHtml(t.cmd)}</code>
            </div>`
          )
          .join("")}
      </div>`
    : "";

  box.innerHTML = `<div class="post-card">
    <h3>${escapeHtml(zone.title)}</h3>
    <p><strong>কেন ও কীভাবে ব্যবহার করবেন:</strong> ${escapeHtml(zone.whyAndHow)}</p>
    <p><strong>চূড়ান্ত পরিচয়:</strong> ${escapeHtml(zone.finalRank)}</p>
    <hr />
    <h4>${escapeHtml(data.stage)} (Level ${data.level})</h4>
    <p>${escapeHtml(data.guide)}</p>
    ${bulletsHtml}
    ${data.code ? `<pre class="term-out">${escapeHtml(data.code)}</pre>` : ""}
    ${toolsHtml}
  </div>`;
}

function renderChat() {
  const chatBox = document.getElementById("chatBox");
  if (!chatBox || !state.user) return;
  const target = (state.activeFriend || document.getElementById("friendCodeInput").value || "").trim();
  if (!target) return;

  const list = state.allMessages.filter(
    (m) =>
      (m.from === state.user.codeName && m.to === target) ||
      (m.from === target && m.to === state.user.codeName)
  );
  chatBox.textContent = list.map((m) => `${m.from} -> ${m.to}: ${m.text}`).join("\n");
}

function renderUnlockSection() {
  const area = document.getElementById("unlockModeArea");
  if (!area) return;
  if (state.unlockedAdvance) {
    area.innerHTML = `<p>✅ আপনার অ্যাডভান্সড অ্যাক্সেস আনলক করা আছে।</p>`;
    return;
  }

  const cfg = state.gateway;
  if (cfg.paymentEnabled) {
    const accs = Array.isArray(cfg.accounts) ? cfg.accounts : [];
    const accHtml = accs.length
      ? accs
          .map(
            (a) =>
              `<div class="post-card"><strong>[${escapeHtml(a.method)}] ${escapeHtml(a.title)}</strong><br/>${escapeHtml(a.info)}</div>`
          )
          .join("")
      : `<p>গেটওয়ে অ্যাকাউন্ট লোড হচ্ছে বা কনফিগার করা আছে।</p>`;

    area.innerHTML = `
      <p>গেটওয়ে: <strong>${escapeHtml(cfg.activeGateway)}</strong></p>
      ${accHtml}
      <input id="txInput" type="text" placeholder="Transaction ID লিখুন" />
      <button id="payConfirmBtn" type="button">সাবমিট করুন</button>
    `;

    document.getElementById("payConfirmBtn").addEventListener("click", async () => {
      const tx = document.getElementById("txInput").value.trim();
      if (!tx) return alert("Transaction ID দিন");
      state.unlockedAdvance = true;
      if (state.user?.uid) {
        await updateUserProgress(state.user.uid, { unlockedAdvance: true, lastTx: tx });
      }
      renderUnlockSection();
    });
  } else {
    const safeUrl = cfg.adUrl && /^https?:\/\//i.test(cfg.adUrl) ? cfg.adUrl : "";
    area.innerHTML = `
      <p>অ্যাড লিংক/কোডের মাধ্যমে আনলক করুন:</p>
      ${safeUrl ? `<p><a href="${escapeHtml(safeUrl)}" target="_blank" rel="noopener noreferrer">অ্যাড লিংক খুলুন</a></p>` : ""}
      ${cfg.adCode ? `<div class="post-card">${escapeHtml(cfg.adCode)}</div>` : ""}
      <button id="watchAdBtn" type="button">আনলক সম্পন্ন করুন</button>
    `;
    document.getElementById("watchAdBtn").addEventListener("click", async () => {
      if (safeUrl) window.open(safeUrl, "_blank", "noopener,noreferrer");
      state.unlockedAdvance = true;
      if (state.user?.uid) {
        await updateUserProgress(state.user.uid, { unlockedAdvance: true });
      }
      renderUnlockSection();
    });
  }
}

function applyUserSession(profile) {
  state.user = profile;
  state.level = Math.min(Math.max(Number(profile.level) || 1, 1), 50);
  state.unlockedAdvance = Boolean(profile.unlockedAdvance);
  state.usedQuestionIds = Array.isArray(profile.usedQuestionIds) ? profile.usedQuestionIds : [];
  state.completedMilestones = Array.isArray(profile.completedMilestones) ? profile.completedMilestones : [];
  state.activeZone = ZONES[profile.lang] ? profile.lang : "html";

  document.getElementById("badgeCodeName").textContent = `Code: ${profile.codeName}`;
  document.getElementById("badgePath").textContent = `Path: ${profile.path}`;
  updateLevelHud();

  document.getElementById("authView").classList.add("hidden");
  document.getElementById("worldView").classList.remove("hidden");

  renderZone(state.activeZone, state.level);
  renderChat();
  renderUnlockSection();
}

watchAuthUser((profile) => {
  if (profile && profile.codeName) {
    applyUserSession(profile);
  } else {
    state.user = null;
    document.getElementById("worldView").classList.add("hidden");
    document.getElementById("authView").classList.remove("hidden");
  }
});

watchGatewayConfig((cfg) => {
  state.gateway = {
    paymentEnabled: cfg.paymentEnabled !== false,
    activeGateway: cfg.activeGateway || "Gateway",
    accounts: cfg.accounts || [],
    adUrl: cfg.adUrl || "",
    adCode: cfg.adCode || ""
  };
  renderUnlockSection();
});

watchCodePosts((posts) => {
  const feed = document.getElementById("postFeed");
  if (!feed) return;
  feed.innerHTML = posts
    .map(
      (p) => `<div class="post-card">
        <strong>[${escapeHtml(p.language)}] ${escapeHtml(p.title)}</strong> — <small>by ${escapeHtml(p.author)}</small>
        <pre class="term-out">${escapeHtml(p.code)}</pre>
      </div>`
    )
    .join("");
});

watchCyberMessages((msgs) => {
  state.allMessages = msgs;
  renderChat();
});

document.getElementById("enterBtn").addEventListener("click", async () => {
  const idOrEmail = document.getElementById("idInput").value.trim() || "cyberuser";
  const pass = document.getElementById("passInput").value.trim();
  const path = document.getElementById("pathSelect").value;
  const lang = document.getElementById("langSelect").value;
  if (pass.length < 6) return alert("পাসকোড/পাসওয়ার্ড অন্তত ৬ অক্ষরের দিন");

  try {
    const profile = await enterCyberWorld({ idOrEmail, password: pass, path, lang });
    applyUserSession(profile);
  } catch (err) {
    alert(`প্রবেশ সমস্যা: ${err.message}`);
  }
});

document.getElementById("logoutBtn").addEventListener("click", async () => {
  if (state.terminalLocked) milestoneCtrl.wipeLockedDraft("লগআউট করেছেন");
  await logoutCyberWorld();
});

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("sideMenu").classList.toggle("hidden");
});

document.querySelectorAll("#sideMenu button").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (state.terminalLocked && btn.dataset.tab !== "milestone") {
      milestoneCtrl.wipeLockedDraft("টার্মিনাল লক অবস্থায় অন্য ট্যাবে গেছেন");
    }
    document.querySelectorAll("main section").forEach((s) => s.classList.add("hidden"));
    document.getElementById(`tab-${btn.dataset.tab}`).classList.remove("hidden");
    document.getElementById("sideMenu").classList.add("hidden");
    if (btn.dataset.tab === "zones") renderZone(state.activeZone, state.level);
    if (btn.dataset.tab === "milestone") milestoneCtrl.renderMilestonePanel();
    if (btn.dataset.tab === "unlock") renderUnlockSection();
  });
});

document.getElementById("startQuizBtn").addEventListener("click", () => {
  openLevelQuiz({
    allQuestions: ALL_QUESTIONS,
    level: state.level,
    usedQuestionIds: state.usedQuestionIds,
    onComplete: async ({ passed, score, nextLevel, usedQuestionIds }) => {
      state.level = nextLevel;
      state.usedQuestionIds = usedQuestionIds;
      alert(
        passed
          ? `পাস (${score}/5)! আপনি এখন লেভেল ${state.level}-এ উন্নীত হয়েছেন।`
          : `ফেল (${score}/5)! আপনি লেভেল ${state.level}-এ নেমে গেছেন। পরের বার নতুন প্রশ্ন পাবেন।`
      );
      updateLevelHud();
      renderZone(state.activeZone, state.level);
      if (state.user?.uid) {
        await updateUserProgress(state.user.uid, {
          level: state.level,
          usedQuestionIds: state.usedQuestionIds
        });
      }
    }
  });
});

document.querySelectorAll("[data-zone]").forEach((btn) => {
  btn.addEventListener("click", () => renderZone(btn.dataset.zone, state.level));
});

document.getElementById("runCmdBtn").addEventListener("click", () => {
  const cmd = document.getElementById("termInput").value.trim();
  const out = document.getElementById("termOutput");
  if (!cmd) return;
  out.textContent += `\n$ ${cmd}\n`;
  if (cmd === "cyber-scan") {
    out.textContent += "[LAB] অনুমোদিত নেটওয়ার্ক ও পোর্ট অডিট লজিক সক্রিয়।\n";
  } else if (cmd === "hash-crack") {
    out.textContent += state.unlockedAdvance
      ? "[LAB] হ্যাশ অডিট ল্যাব সক্রিয়।\n"
      : "[LOCKED] আনলক ট্যাব থেকে অ্যাডভান্সড ল্যাব আনলক করুন।\n";
  } else {
    out.textContent += "কমান্ড: cyber-scan, hash-crack\n";
  }
  document.getElementById("termInput").value = "";
});

document.getElementById("publishPostBtn").addEventListener("click", async () => {
  if (!state.user) return;
  const title = document.getElementById("postTitle").value.trim();
  const language = document.getElementById("postLang").value.trim() || "Code";
  const code = document.getElementById("postCode").value.trim();
  if (!title || !code) return alert("শিরোনাম ও কোড লিখুন");

  await publishCodePost({ author: state.user.codeName, title, language, code });
  document.getElementById("postTitle").value = "";
  document.getElementById("postLang").value = "";
  document.getElementById("postCode").value = "";
});

document.getElementById("addFriendBtn").addEventListener("click", () => {
  const target = document.getElementById("friendCodeInput").value.trim();
  if (!target) return alert("কোড নাম লিখুন");
  state.activeFriend = target;
  document.getElementById("friendListBox").innerHTML = `<p>Active Chat: ${escapeHtml(target)}</p>`;
  renderChat();
});

document.getElementById("sendChatBtn").addEventListener("click", async () => {
  if (!state.user) return;
  const to = (document.getElementById("friendCodeInput").value || state.activeFriend || "").trim();
  const text = document.getElementById("chatMsgInput").value.trim();
  if (!to || !text) return alert("কোড নাম ও মেসেজ লিখুন");
  state.activeFriend = to;
  await sendCyberMessage({ from: state.user.codeName, to, text });
  document.getElementById("chatMsgInput").value = "";
});