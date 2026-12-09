const TOPICS_Q2 = [
  "HTML ফর্ম ও সিম্যান্টিক সেকশন",
  "CSS Flexbox, Grid ও রেসপন্সিভ নিয়ম",
  "JavaScript DOM ও ইনপুট ভ্যালিডেশন",
  "Python লুপ, ফাইল ও অটোমেশন",
  "সেন্সর, কন্ট্রোলার ও নেটওয়ার্ক অডিট"
];

function buildLevelPack(startLevel, endLevel, prefix) {
  const list = [];
  for (let lvl = startLevel; lvl <= endLevel; lvl++) {
    for (let n = 1; n <= 50; n++) {
      const topic = TOPICS_Q2[(lvl + n) % TOPICS_Q2.length];
      list.push({
        id: `${prefix}-l${lvl}-q${n}`,
        level: lvl,
        q: `[L${lvl} | Q${n}/50] ${topic}: কোন পদ্ধতিটি সঠিক প্রযুক্তিগত সমাধান দেয়?`,
        opts: [
          "সঠিক ইনপুট যাচাই, লগ পর্যবেক্ষণ ও নিরাপদ ল্যাব ব্যবহার",
          "সিকিউরিটি যাচাই বাদ দিয়ে সরাসরি ঝুঁকি নেওয়া"
        ],
        ans: 0
      });
    }
  }
  return list;
}

export const questionsQ2 = buildLevelPack(14, 26, "q2");