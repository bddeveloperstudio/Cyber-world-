const TOPICS_Q3 = [
  "ওয়েবসাইট আর্কিটেকচার ও অ্যাক্সেসিবিলিটি",
  "ডিজাইন সিস্টেম ও থিম কনসিস্টেন্সি",
  "স্টেট ম্যানেজমেন্ট ও এরর হ্যান্ডলিং",
  "Python মডিউল ও রিপোর্ট পাইপলাইন",
  "রোবটিক সেফটি ও ডিফেন্সিভ টুলিং"
];

function buildLevelPack(startLevel, endLevel, prefix) {
  const list = [];
  for (let lvl = startLevel; lvl <= endLevel; lvl++) {
    for (let n = 1; n <= 50; n++) {
      const topic = TOPICS_Q3[(lvl + n) % TOPICS_Q3.length];
      list.push({
        id: `${prefix}-l${lvl}-q${n}`,
        level: lvl,
        q: `[L${lvl} | Q${n}/50] ${topic}: সিস্টেমের নির্ভরযোগ্যতা বাড়াতে কোনটি করণীয়?`,
        opts: [
          "ধারাবাহিক টেস্টিং, সীমিত প্রিভিলেজ ও ডকুমেন্টেশন রাখা",
          "ত্রুটি ও লগ উপেক্ষা করে কাজ চালিয়ে যাওয়া"
        ],
        ans: 0
      });
    }
  }
  return list;
}

export const questionsQ3 = buildLevelPack(27, 38, "q3");