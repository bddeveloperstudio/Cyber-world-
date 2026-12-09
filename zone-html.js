export const htmlZone = {
  key: "html",
  title: "HTML Zone (শূন্য থেকে পূর্ণাঙ্গ ওয়েবসাইট — ৫০ লেভেল)",
  whyAndHow:
    "HTML ওয়েবপেজের মূল কাঠামো তৈরি করে। প্যারেন্ট ট্যাগের ভেতরের চাইল্ড ট্যাগগুলো ২ স্পেস ইনডেন্ট করলে কোড পড়া ও ডিবাগ করা সহজ হয়।",
  finalRank: "Web Structure Architect (Level 50)",
  getLevelContent(level) {
    const lvl = Math.min(Math.max(Number(level) || 1, 1), 50);
    if (lvl <= 10) {
      return {
        level: lvl,
        stage: "বেসিক ও স্পেস নিয়ম (Level 1–10)",
        guide: "ডকুমেন্ট কাঠামো, হেডিং, প্যারাগ্রাফ ও ২-স্পেস ইনডেন্টেশন অনুশীলন।",
        code: `<!DOCTYPE html>\n<html>\n<head>\n  <title>HTML Level ${lvl}</title>\n</head>\n<body>\n  <h1>Level ${lvl}: Structure & Spacing</h1>\n  <p>২ স্পেস ভেতরে ট্যাগ লিখুন।</p>\n</body>\n</html>`
      };
    }
    if (lvl <= 30) {
      return {
        level: lvl,
        stage: "ইন্টারমিডিয়েট কম্পোনেন্ট (Level 11–30)",
        guide: "ফর্ম, ইনপুট ভ্যালিডেশন, টেবিল, লিস্ট ও সেকশন ব্লক তৈরি।",
        code: `<section class="module-${lvl}">\n  <h2>Module ${lvl} Form</h2>\n  <form>\n    <input type="text" placeholder="Username" required>\n    <button type="submit">Save</button>\n  </form>\n</section>`
      };
    }
    return {
      level: lvl,
      stage: "সম্পূর্ণ ওয়েবসাইট বিল্ড (Level 31–50)",
      guide: "Header, Navigation, Main Content, Pricing/Cards ও Footer যুক্ত পূর্ণাঙ্গ ওয়েবসাইট কাঠামো।",
      code: `<div class="site-shell">\n  <header><h1>BD developer.com — Site v${lvl}</h1></header>\n  <nav><a href="#home">Home</a> | <a href="#docs">Docs</a></nav>\n  <main id="home">\n    <article><h2>Complete Page Architecture</h2><p>Level ${lvl} production layout.</p></article>\n  </main>\n  <footer><small>Built in Cyber World</small></footer>\n</div>`
    };
  }
};