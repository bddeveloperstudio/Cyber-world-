const TOPICS_Q1 = [
  "HTML কাঠামো ও ২-স্পেস ইনডেন্ট",
  "CSS বক্স মডেল ও মার্জিন/প্যাডিং",
  "JavaScript ভেরিয়েবল ও কন্ডিশন",
  "Python ৪-স্পেস ইনডেন্টেশন",
  "স্মার্টফোন হার্ডওয়্যার ও ডিফেন্সিভ সিকিউরিটি"
];

function buildLevelPack(startLevel, endLevel, prefix) {
  const list = [];
  for (let lvl = startLevel; lvl <= endLevel; lvl++) {
    for (let n = 1; n <= 50; n++) {
      const topic = TOPICS_Q1[(lvl + n) % TOPICS_Q1.length];
      list.push({
        id: `${prefix}-l${lvl}-q${n}`,
        level: lvl,
        q: `[L${lvl} | Q${n}/50] ${topic}: কোন চর্চাটি সঠিক ও নিরাপদ?`,
        opts: [
          "পরিষ্কার কোড/স্পেস ও অনুমোদিত সিকিউরিটি নীতি অনুসরণ করা",
          "যাচাই বা অনুমতি ছাড়া এলোমেলোভাবে চালানো"
        ],
        ans: 0
      });
    }
  }
  return list;
}

export const questionsQ1 = buildLevelPack(1, 13, "q1");