export function esc(v) {
  return String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function getZoneInfo(zoneKey, level) {
  const lvl = Math.min(Math.max(Number(level) || 1, 1), 50);
  const map = {
    html: {
      title: "HTML Zone (১–৫০ লেভেল)",
      desc: "২-স্পেস ইনডেন্ট থেকে শুরু করে পূর্ণাঙ্গ ওয়েবসাইট কাঠামো।",
      code: `<section>\n  <h2>HTML Level ${lvl}</h2>\n  <p>পরিষ্কার কাঠামো ও ইনডেন্ট ব্যবহার করুন।</p>\n</section>`
    },
    css: {
      title: "CSS Zone (১–৫০ লেভেল)",
      desc: "বক্স মডেল, ফ্লেক্স/গ্রিড ও রেসপন্সিভ থিম ডিজাইন।",
      code: `.card-${lvl} {\n  padding: 14px;\n  border-radius: 10px;\n}`
    },
    js: {
      title: "JavaScript Zone (১–৫০ লেভেল)",
      desc: "ভেরিয়েবল, লজিক ও ইন্টারঅ্যাক্টিভ অ্যাপ লজিক।",
      code: `function checkPass(score) {\n  return score >= 3;\n}`
    },
    python: {
      title: "Python Zone (১–৫০ লেভেল)",
      desc: "৪-স্পেস ইনডেন্টেশন থেকে অটোমেশন ও সিস্টেম স্ক্রিপ্ট।",
      code: `def verify_level(lvl):\n    return lvl >= 1`
    },
    tech: {
      title: "Technology Zone (স্মার্টফোন থেকে রোবট — ১–৫০ লেভেল)",
      desc: "SoC, RAM, Storage, Battery, Sensors থেকে মোটর ও রোবট কন্ট্রোল।",
      code: `// Level ${lvl}: Sensor -> Controller -> Actuator`
    },
    hacking: {
      title: "Ethical Hacking Zone (ডিফেন্স ও ১০ টুলস — ১–৫০ লেভেল)",
      desc: "অনুমোদিত ল্যাবে সিকিউরিটি অডিট ও প্রতি লেভেলে ১০টি টুলস ব্যবহার।",
      code: `# Level ${lvl}: Nmap, Wireshark, Burp Suite, ZAP, Gobuster, Nikto, OpenSSL, Curl, Netcat, Lynis`
    }
  };
  return map[zoneKey] || map.html;
}

export function buildQuestionPool(level, usedIds, customQuestions = []) {
  const adminMatch = (customQuestions || []).filter((q) => Number(q.level || level) === Number(level));
  const base = Array.from({ length: 50 }, (_, i) => ({
    id: `lvl-${level}-q-${i + 1}`,
    level,
    q: `[Level ${level} | Q${i + 1}/50] নিরাপদ ও সঠিক প্রযুক্তিগত নিয়ম কোনটি?`,
    opts: ["সঠিক যাচাই ও অনুমোদিত নিয়ম মানা", "যাচাই ছাড়া ঝুঁকি নেওয়া"],
    ans: 0
  }));

  const combined = [...adminMatch, ...base];
  let unused = combined.filter((q) => !usedIds.includes(q.id));
  if (unused.length < 5) {
    const ids = new Set(combined.map((q) => q.id));
    usedIds = usedIds.filter((id) => !ids.has(id));
    unused = [...combined];
  }

  return {
    picked: unused.sort(() => 0.5 - Math.random()).slice(0, 5),
    cleanUsedIds: usedIds
  };
}

export async function loadDynamicPlugins(pluginFiles = []) {
  const mount = document.getElementById("pluginMountBox");
  if (!mount) return;
  if (!Array.isArray(pluginFiles) || !pluginFiles.length) {
    mount.innerHTML = `<p class="sub">এখনো কোনো অতিরিক্ত ফিচার ফাইল যুক্ত করা হয়নি।</p>`;
    return;
  }

  mount.innerHTML = "";
  for (const rawName of pluginFiles) {
    const file = String(rawName || "").trim();
    if (!/^[a-zA-Z0-9._/-]+\.js$/.test(file)) continue;
    const itemWrap = document.createElement("div");
    itemWrap.className = "post-card";
    itemWrap.innerHTML = `<strong>Module: ${esc(file)}</strong>`;
    mount.appendChild(itemWrap);

    try {
      const mod = await import(`./${file}`);
      if (typeof mod.mountFeature === "function") {
        await mod.mountFeature(itemWrap);
      }
    } catch (err) {
      itemWrap.innerHTML += `<p class="warn">লোড সমস্যা (${esc(file)}): ${esc(err.message)}</p>`;
    }
  }
}