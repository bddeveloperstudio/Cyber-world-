const TOPICS_Q4 = [
  "প্রোডাকশন ওয়েব লেআউট ও পারফরম্যান্স",
  "স্কেলেবল UI কাঠামো",
  "সিকিউর কোডিং ও স্টেট সুরক্ষা",
  "অটোমেশন স্ক্রিপ্টিং ও সিস্টেম হার্ডেনিং",
  "অটোনোমাস কন্ট্রোল ও ফরেনসিক/ডিফেন্স নীতি"
];

function buildLevelPack(startLevel, endLevel, prefix) {
  const list = [];
  for (let lvl = startLevel; lvl <= endLevel; lvl++) {
    for (let n = 1; n <= 50; n++) {
      const topic = TOPICS_Q4[(lvl + n) % TOPICS_Q4.length];
      list.push({
        id: `${prefix}-l${lvl}-q${n}`,
        level: lvl,
        q: `[L${lvl} | Q${n}/50] ${topic}: অ্যাডভান্সড পর্যায়ে সঠিক নিরাপত্তা ও মান বজায় রাখার উপায় কী?`,
        opts: [
          "নিরাপদ ডিফল্ট, নিয়মিত অডিট ও অনুমোদিত পরিবেশে যাচাই",
          "সব নিয়ম শিথিল করে অপরীক্ষিত কোড চালানো"
        ],
        ans: 0
      });
    }
  }
  return list;
}

export const questionsQ4 = buildLevelPack(39, 50, "q4");