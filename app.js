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

const state = {
  user: null,
  level: 1,
  unlockedAdvance: false,
  activeFriend: "",
  gateway: {
    paymentEnabled: true,
    activeGateway: "Bank Transfer",
    accounts: [],
    adUrl: "",
    adCode: ""
  },
  allMessages: []
};

// Block copy/paste/context menu
document.addEventListener("copy", (e) => e.preventDefault());
document.addEventListener("paste", (e) => e.preventDefault());
document.addEventListener("contextmenu", (e) => e.preventDefault());

function generateCodeName() {
  const num = Math.floor(100 + Math.random() * 899);
  const sym1 = Math.floor(1 + Math.random() * 9);
  const sym2 = Math.floor(1 + Math.random() * 9);
  return Math.random() > 0.5 ? `lu ${num}` : `team ${sym1}#${sym2}#`;
}

// Matrix background
const canvas = document.getElementById("matrixBg");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
const drops = Array(Math.floor(canvas.width / 16)).fill(1);
setInterval(() => {
  if (!document.getElementById("toggleMatrix")?.checked) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    return;
  }
  ctx.fillStyle = "rgba(7, 11, 18, 0.08)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#22d3ee";
  ctx.font = "14px monospace";
  drops.forEach((y, i) => {
    const char = Math.random() > 0.5 ? "1" : "0";
    ctx.fillText(char, i * 16, y * 16);
    drops[i] = y * 16 > canvas.height && Math.random() > 0.975 ? 0 : y + 1;
  });
}, 50);

function applyUserSession(profile) {
  state.user = profile;
  state.level = profile.level || 1;
  state.unlockedAdvance = Boolean(profile.unlockedAdvance);

  document.getElementById("badgeCodeName").textContent = `Code: ${profile.codeName}`;
  document.getElementById("badgePath").textContent = `Path: ${profile.path}`;
  document.getElementById("levelStatus").textContent =
    `লেভেল: ${state.level} | পরীক্ষা: ৩টির মধ্যে ২টি পাস করলে পরের লেভেল`;

  document.getElementById("authView").classList.add("hidden");
  document.getElementById("worldView").classList.remove("hidden");

  if (typeof renderZone === "function") renderZone("html", "zoneDisplay");
  renderFriends();
  renderChat();
  renderUnlockSection();
}

// Watch Firebase Auth state automatically
watchAuthUser((profile) => {
  if (profile && profile.codeName) {
    applyUserSession(profile);
  } else {
    state.user = null;
    document.getElementById("worldView").classList.add("hidden");
    document.getElementById("authView").classList.remove("hidden");
  }
});

// Live Gateway & Ad Config from Admin Repo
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

// Live Community Code/Project Posts
watchCodePosts((posts) => {
  if (typeof WorldCommunity !== "undefined") {
    localStorage.setItem(WorldCommunity.postsKey, JSON.stringify(posts));
  }
  renderPosts(posts);
});

// Live Messages
watchCyberMessages((msgs) => {
  state.allMessages = msgs;
  renderChat();
});

// Enter World (Login / Register in Firebase)
document.getElementById("enterBtn").addEventListener("click", async () => {
  const idOrEmail = document.getElementById("idInput").value.trim() || "cyberuser";
  const pass = document.getElementById("passInput").value.trim();
  const path = document.getElementById("pathSelect").value;
  const lang = document.getElementById("langSelect").value;

  if (pass.length < 6) return alert("পাসকোড/পাসওয়ার্ড অন্তত ৬ অক্ষরের দিন");

  try {
    const profile = await enterCyberWorld({
      idOrEmail,
      password: pass,
      path,
      lang,
      codeName: generateCodeName()
    });
    applyUserSession(profile);
  } catch (err) {
    alert(`লগইন/রেজিস্ট্রেশন সমস্যা: ${err.message}`);
  }
});

// Logout
document.getElementById("logoutBtn").addEventListener("click", async () => {
  await logoutCyberWorld();
});

// Menu & Tabs
document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("sideMenu").classList.toggle("hidden");
});

document.querySelectorAll("#sideMenu button").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("main section").forEach((s) => s.classList.add("hidden"));
    document.getElementById(`tab-${btn.dataset.tab}`).classList.remove("hidden");
    document.getElementById("sideMenu").classList.add("hidden");
    if (btn.dataset.tab === "unlock") renderUnlockSection();
    if (btn.dataset.tab === "community") {
      renderFriends();
      renderChat();
    }
  });
});

// 3 Random Questions Quiz (2/3 pass)
const questionBank = [
  { q: "HTTPS কেন ব্যবহার করা হয়?", opts: ["এনক্রিপ্টেড ডেটার জন্য", "ছবি বড় করার জন্য"], ans: 0 },
  { q: "ফায়ারওয়ালের প্রধান কাজ কী?", opts: ["নেটওয়ার্ক ট্রাফিক নিয়ন্ত্রণ", "কি-বোর্ড ক্লিন করা"], ans: 0 },
  { q: "শক্তিশালী পাসওয়ার্ডের বৈশিষ্ট্য কী?", opts: ["লম্বা ও মিশ্র অক্ষর", "শুধু জন্মসাল"], ans: 0 },
  { q: "সিমুলেটেড ল্যাবের সুবিধা কী?", opts: ["নিরাপদ অনুশীলন ও লজিক শেখা", "লাইভ সার্ভার ডাউন করা"], ans: 0 }
];

document.getElementById("startQuizBtn").addEventListener("click", () => {
  const picked = [...questionBank].sort(() => 0.5 - Math.random()).slice(0, 3);
  const box = document.getElementById("quizBox");
  box.classList.remove("hidden");
  box.innerHTML = picked.map((item, idx) => `
    <p><strong>${idx + 1}. ${item.q}</strong></p>
    ${item.opts.map((o, i) => `<label><input type="radio" name="q${idx}" value="${i}"> ${o}</label>`).join("")}
  `).join("") + `<button id="submitQuizBtn" type="button">পরীক্ষা জমা দিন</button>`;

  document.getElementById("submitQuizBtn").addEventListener("click", async () => {
    let score = 0;
    picked.forEach((item, idx) => {
      const sel = document.querySelector(`input[name="q${idx}"]:checked`);
      if (sel && Number(sel.value) === item.ans) score++;
    });

    if (score >= 2) {
      state.level++;
      alert(`পাস (${score}/3)! আপনি লেভেল ${state.level}-এ গেছেন।`);
    } else {
      state.level = 1;
      alert(`ফেল (${score}/3)! লেভেল ১ থেকে শুরু করুন, পরের বার নতুন প্রশ্ন আসবে।`);
    }

    document.getElementById("levelStatus").textContent =
      `লেভেল: ${state.level} | পরীক্ষা: ৩টির মধ্যে ২টি পাস করলে পরের লেভেল`;
    box.classList.add("hidden");

    if (state.user?.uid) {
      await updateUserProgress(state.user.uid, { level: state.level });
    }
  });
});

// Simulated Terminal
const termOut = document.getElementById("termOutput");
document.getElementById("runCmdBtn").addEventListener("click", () => {
  const cmd = document.getElementById("termInput").value.trim();
  if (!cmd) return;
  termOut.textContent += `\n$ ${cmd}\n`;

  if (cmd === "cyber-scan") {
    termOut.textContent += `[SIMULATED] Ports 80, 443 open.\n[REAL LOGIC] খোলা পোর্ট জানা মানে সার্ভিস চালু আছে; অপ্রয়োজনীয় পোর্ট বন্ধ রাখা ডিফেন্সের মূল ধাপ।\n`;
  } else if (cmd === "hash-crack") {
    if (!state.unlockedAdvance) {
      termOut.textContent += `[LOCKED] অ্যাডভান্সড টুল আনলক করুন (গেটওয়ে পেমেন্ট বা অ্যাড লিংক/কোড দিয়ে)।\n`;
    } else {
      termOut.textContent += `[SIMULATED] Sample hash matched: admin123\n[REAL LOGIC] সল্টেড হ্যাশিং ব্যবহার করলে প্রি-কম্পিউটেড টেবিল দিয়ে ক্র্যাক করা কঠিন হয়।\n`;
    }
  } else {
    termOut.textContent += `ব্যবহারযোগ্য কমান্ড: cyber-scan, hash-crack\n`;
  }
  document.getElementById("termInput").value = "";
});

// Community: Project/Code Posts, Friends & Text Chat
function renderPosts(posts = []) {
  const feed = document.getElementById("postFeed");
  if (!feed) return;
  feed.innerHTML = posts.map((p) => `
    <div class="post-card">
      <strong>[${p.language}] ${p.title}</strong> — <small>by ${p.author}</small>
      <pre class="term-out">${(p.code || "").replace(/</g, "&lt;")}</pre>
    </div>
  `).join("");
}

function renderFriends() {
  const box = document.getElementById("friendListBox");
  if (!box || typeof WorldCommunity === "undefined") return;
  const friends = WorldCommunity.getFriends();
  box.innerHTML = friends.length
    ? friends.map((f) => `<button type="button" data-friend="${f}">চ্যাট: ${f}</button>`).join("")
    : `<p>এখনো কোনো ফ্রেন্ড যুক্ত করা হয়নি।</p>`;

  box.querySelectorAll("[data-friend]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeFriend = btn.getAttribute("data-friend");
      document.getElementById("friendCodeInput").value = state.activeFriend;
      renderChat();
    });
  });
}

function renderChat() {
  const chatBox = document.getElementById("chatBox");
  if (!chatBox || !state.user) return;
  const target = (state.activeFriend || document.getElementById("friendCodeInput").value || "").trim();
  if (!target) return;

  const filtered = state.allMessages.filter(
    (m) =>
      (m.from === state.user.codeName && m.to === target) ||
      (m.from === target && m.to === state.user.codeName)
  );

  chatBox.textContent = filtered
    .map((m) => `${m.from} -> ${m.to}: ${m.text}`)
    .join("\n");
}

document.getElementById("publishPostBtn").addEventListener("click", async () => {
  if (!state.user) return;
  const title = document.getElementById("postTitle").value.trim();
  const lang = document.getElementById("postLang").value.trim() || "Code";
  const code = document.getElementById("postCode").value.trim();
  if (!title || !code) return alert("প্রজেক্টের নাম ও কোড লিখুন");

  await publishCodePost({
    author: state.user.codeName,
    title,
    language: lang,
    code
  });

  document.getElementById("postTitle").value = "";
  document.getElementById("postLang").value = "";
  document.getElementById("postCode").value = "";
  alert("প্রজেক্ট ও কোড জগতের ফিডে পোস্ট হয়েছে!");
});

document.getElementById("addFriendBtn").addEventListener("click", () => {
  if (!state.user || typeof WorldCommunity === "undefined") return;
  const target = document.getElementById("friendCodeInput").value.trim();
  const res = WorldCommunity.addFriendByCodeName(state.user.codeName, target);
  alert(res.msg);
  if (res.ok) {
    state.activeFriend = target;
    renderFriends();
    renderChat();
  }
});

document.getElementById("sendChatBtn").addEventListener("click", async () => {
  if (!state.user) return;
  const target = (document.getElementById("friendCodeInput").value || state.activeFriend || "").trim();
  const msg = document.getElementById("chatMsgInput").value.trim();
  if (!target || !msg) return alert("কোড নাম ও টেক্সট মেসেজ লিখুন");

  state.activeFriend = target;
  await sendCyberMessage({
    from: state.user.codeName,
    to: target,
    text: msg
  });

  document.getElementById("chatMsgInput").value = "";
});

// Advance Unlock: Admin Gateway OR Ad Link/Code
function renderUnlockSection() {
  const area = document.getElementById("unlockModeArea");
  if (!area) return;
  if (state.unlockedAdvance) {
    area.innerHTML = `<p>✅ আপনার অ্যাডভান্সড লেভেল ও টুলস আনলক করা আছে।</p>`;
    return;
  }

  const cfg = state.gateway;
  if (cfg.paymentEnabled) {
    const accs = cfg.accounts || [];
    const accHtml = accs.length
      ? accs.map((a) => `<div class="post-card"><strong>[${a.method}] ${a.title}</strong><br/>${a.info}</div>`).join("")
      : `<p>অ্যাডমিন প্যানেল থেকে এখনো অ্যাকাউন্ট যুক্ত করা হয়নি।</p>`;

    area.innerHTML = `
      <p>অ্যাক্টিভ গেটওয়ে: <strong>${cfg.activeGateway}</strong></p>
      ${accHtml}
      <input id="txInput" type="text" placeholder="পেমেন্ট ট্রানজেকশন আইডি লিখুন" />
      <button id="payConfirmBtn" type="button">পেমেন্ট সাবমিট করুন</button>
    `;

    document.getElementById("payConfirmBtn").addEventListener("click", async () => {
      const tx = document.getElementById("txInput").value.trim();
      if (!tx) return alert("ট্রানজেকশন আইডি দিন");
      state.unlockedAdvance = true;
      if (state.user?.uid) {
        await updateUserProgress(state.user.uid, { unlockedAdvance: true, lastTx: tx });
      }
      alert("পেমেন্ট রেকর্ড হয়েছে! অ্যাডভান্সড ফিচার আনলক হয়েছে।");
      renderUnlockSection();
    });
  } else {
    const adLinkHtml = cfg.adUrl
      ? `<p><a href="${cfg.adUrl}" target="_blank" rel="noopener noreferrer" style="color:#38bdf8;">👉 অ্যাড লিংক খুলুন</a></p>`
      : "";
    const adCodeHtml = cfg.adCode
      ? `<div class="post-card">${cfg.adCode}</div>`
      : "";

    area.innerHTML = `
      <p>বর্তমানে পেমেন্ট গেটওয়ে বন্ধ আছে। অ্যাড দেখে/খুলে আনলক করুন:</p>
      ${adLinkHtml}
      ${adCodeHtml}
      <button id="watchAdBtn" type="button">অ্যাড দেখা সম্পন্ন হলে আনলক করুন</button>
    `;

    document.getElementById("watchAdBtn").addEventListener("click", () => {
      if (cfg.adUrl) {
        window.open(cfg.adUrl, "_blank", "noopener,noreferrer");
      }
      setTimeout(async () => {
        state.unlockedAdvance = true;
        if (state.user?.uid) {
          await updateUserProgress(state.user.uid, { unlockedAdvance: true });
        }
        alert("অ্যাড সম্পন্ন! অ্যাডভান্সড ফিচার আনলক হয়েছে।");
        renderUnlockSection();
      }, 1500);
    });
  }
}