export const jsZone = {
  key: "js",
  title: "JavaScript Zone (লজিক থেকে পূর্ণাঙ্গ ওয়েব অ্যাপ — ৫০ লেভেল)",
  whyAndHow:
    "JavaScript ওয়েবসাইটকে ইন্টারঅ্যাক্টিভ করে। ফাংশন ও কন্ডিশনের ভেতরে ২ স্পেস ইনডেন্ট ব্যবহার করুন।",
  finalRank: "Full-Stack JS Engineer (Level 50)",
  getLevelContent(level) {
    const lvl = Math.min(Math.max(Number(level) || 1, 1), 50);
    if (lvl <= 15) {
      return {
        level: lvl,
        stage: "ভেরিয়েবল, শর্ত ও ফাংশন (Level 1–15)",
        guide: "কন্ডিশনাল লজিক, অ্যারে ও রিটার্ন ভ্যালু।",
        code: `function evaluateLevel(score) {\n  if (score >= 3) return "PROMOTE";\n  return "DEMOTE";\n}\nconsole.log("Level ${lvl}:", evaluateLevel(3));`
      };
    }
    if (lvl <= 35) {
      return {
        level: lvl,
        stage: "DOM ও স্টেট ম্যানেজমেন্ট (Level 16–35)",
        guide: "ইনপুট ফিল্টার, ইভেন্ট হ্যান্ডলিং ও ডেটা প্রসেসিং।",
        code: `function filterItems(list, keyword) {\n  const q = keyword.trim().toLowerCase();\n  return list.filter((item) => item.toLowerCase().includes(q));\n}`
      };
    }
    return {
      level: lvl,
      stage: "সম্পূর্ণ ওয়েব অ্যাপ মডিউল (Level 36–50)",
      guide: "স্টেট, ভ্যালিডেশন ও রেন্ডার পাইপলাইন যুক্ত পূর্ণাঙ্গ অ্যাপ লজিক।",
      code: `class AppController {\n  constructor() {\n    this.state = { level: ${lvl}, ready: true };\n  }\n  getStatus() {\n    return \`Active @ Level \${this.state.level}\`;\n  }\n}`
    };
  }
};