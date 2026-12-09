export const cssZone = {
  key: "css",
  title: "CSS Zone (ডিজাইন ও রেসপন্সিভ লেআউট — ৫০ লেভেল)",
  whyAndHow:
    "CSS ওয়েবসাইটের রঙ, লেআউট, ফন্ট ও রেসপন্সিভ আচরণ ঠিক করে। { } ব্লকের ভেতরে property: value; আকারে লিখে ২ স্পেস ইনডেন্ট দিন।",
  finalRank: "UI & Responsive Systems Designer (Level 50)",
  getLevelContent(level) {
    const lvl = Math.min(Math.max(Number(level) || 1, 1), 50);
    if (lvl <= 15) {
      return {
        level: lvl,
        stage: "কালার, বক্স মডেল ও স্পেসিং (Level 1–15)",
        guide: "margin, padding, border এবং রঙের ভারসাম্য।",
        code: `.box-${lvl} {\n  padding: 16px;\n  margin: 10px 0;\n  border-radius: 10px;\n  background: #0f172a;\n  color: #e2e8f0;\n}`
      };
    }
    if (lvl <= 35) {
      return {
        level: lvl,
        stage: "Flexbox, Grid ও Media Query (Level 16–35)",
        guide: "মোবাইল ও ডেস্কটপ স্ক্রিনে গ্রিড ও ফ্লেক্স দিয়ে লেআউট সাজানো।",
        code: `.grid-${lvl} {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 14px;\n}`
      };
    }
    return {
      level: lvl,
      stage: "সম্পূর্ণ ওয়েবসাইট থিম সিস্টেম (Level 36–50)",
      guide: "ভেরিয়েবল, কার্ড, বাটন ও রেসপন্সিভ হেডার-ফুটার সমন্বিত পূর্ণাঙ্গ স্টাইল।",
      code: `:root {\n  --accent: #38bdf8;\n  --surface: #111827;\n}\n\n.app-card {\n  background: var(--surface);\n  border: 1px solid rgba(56, 189, 248, 0.35);\n  padding: 20px;\n}`
    };
  }
};