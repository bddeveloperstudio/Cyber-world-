export const pythonZone = {
  key: "python",
  title: "Python Zone (৪-স্পেস নিয়ম থেকে পূর্ণাঙ্গ সিস্টেম — ৫০ লেভেল)",
  whyAndHow:
    "Python-এ ব্লক বোঝাতে ঠিক ৪টি স্পেস ইনডেন্ট দিতে হয়। অটোমেশন, ডাটা ও সিকিউরিটি টুল বানাতে এটি শক্তিশালী।",
  finalRank: "Python Systems & Automation Master (Level 50)",
  getLevelContent(level) {
    const lvl = Math.min(Math.max(Number(level) || 1, 1), 50);
    if (lvl <= 15) {
      return {
        level: lvl,
        stage: "৪-স্পেস ইনডেন্টেশন ও বেসিক (Level 1–15)",
        guide: "def, if, else-এর নিচে ৪ স্পেস দিয়ে ব্লক লেখা।",
        code: `def check_access(level_num):\n    if level_num >= ${lvl}:\n        return "GRANTED"\n    return "LOCKED"\n\nprint(check_access(${lvl}))`
      };
    }
    if (lvl <= 35) {
      return {
        level: lvl,
        stage: "লুপ, ফাইল ও অটোমেশন (Level 16–35)",
        guide: "লিস্ট প্রসেসিং, পার্সিং ও রিপোর্ট তৈরি।",
        code: `targets = ["10.0.0.1", "10.0.0.2"]\nfor host in targets:\n    print(f"[Level ${lvl}] Auditing {host}")`
      };
    }
    return {
      level: lvl,
      stage: "সম্পূর্ণ প্রজেক্ট ইঞ্জিন (Level 36–50)",
      guide: "ক্লাস, কনফিগ ও ভ্যালিডেশনসহ পূর্ণাঙ্গ Python প্রজেক্ট।",
      code: `class TaskRunner:\n    def __init__(self, level):\n        self.level = level\n\n    def run(self, items):\n        return [x.strip() for x in items if x.strip()]\n\nrunner = TaskRunner(${lvl})`
    };
  }
};