const CodingZones = {
  html: {
    title: "HTML Zone (শূন্য থেকে শেষ পর্যন্ত)",
    steps: [
      "ধাপ ১ (Basic): ট্যাগ, হেডিং, প্যারাগ্রাফ ও পেজ স্ট্রাকচার",
      "ধাপ ২ (Core): ফর্ম, ইনপুট, টেবিল ও মিডিয়া এম্বেড",
      "ধাপ ৩ (Advance): সিম্যান্টিক SEO, অ্যাক্সেসিবিলিটি ও সিকিউর ফর্ম"
    ],
    sampleCode: "<!DOCTYPE html>\n<html>\n  <body><h1>Cyber World</h1></body>\n</html>"
  },
  css: {
    title: "CSS Zone (শূন্য থেকে শেষ পর্যন্ত)",
    steps: [
      "ধাপ ১ (Basic): কালার, ফন্ট, মার্জিন ও প্যাডিং",
      "ধাপ ২ (Core): Flexbox, Grid ও রেসপন্সিভ মোবাইল ডিজাইন",
      "ধাপ ৩ (Advance): অ্যানিমেশন, গ্লাস ইফেক্ট ও কাস্টম থিম"
    ],
    sampleCode: ".cyber-box {\n  background: #0d131e;\n  border: 1px solid #22d3ee;\n}"
  },
  js: {
    title: "JavaScript Zone (শূন্য থেকে শেষ পর্যন্ত)",
    steps: [
      "ধাপ ১ (Basic): ভেরিয়েবল, ফাংশন, কন্ডিশন ও লুপ",
      "ধাপ ২ (Core): DOM ম্যানিপুলেশন, ইভেন্ট ও API ডেটা",
      "ধাপ ৩ (Advance): সিকিউর লজিক, স্যান্ডবক্স ও অ্যাপ আর্কিটেকচার"
    ],
    sampleCode: "function checkAccess(level) {\n  return level >= 2 ? 'Unlocked' : 'Locked';\n}"
  },
  python: {
    title: "Python Zone (শূন্য থেকে শেষ পর্যন্ত)",
    steps: [
      "ধাপ ১ (Basic): প্রিন্ট, ডেটা টাইপ, লিস্ট ও লুপ",
      "ধাপ ২ (Core): ফাংশন, ফাইল হ্যান্ডলিং ও মডিউল",
      "ধাপ ৩ (Advance): নেটওয়ার্ক লজিক, হ্যাশ চেকিং ও অটোমেশন"
    ],
    sampleCode: "def verify_hash(text):\n    return f'Checked: {len(text)} chars'"
  },
  robotics: {
    title: "Tech Zone: স্মার্টফোন থেকে ফিউচার রোবটিক্স",
    steps: [
      "ধাপ ১ (Basic): স্মার্টফোন সেন্সর, প্রসেসর ও OS কীভাবে কাজ করে",
      "ধাপ ২ (Core): মাইক্রোকন্ট্রোলার, IoT ও অটোমেশন লজিক",
      "ধাপ ৩ (Advance): AI ভিশন ও ফিউচার রোবটিক্স"
    ],
    sampleCode: "// Sensor -> Logic -> Actuator Loop\nif (distance < 20) stopMotor();"
  }
};

function renderZone(zoneKey, targetElementId) {
  const zone = CodingZones[zoneKey];
  const box = document.getElementById(targetElementId);
  if (!zone || !box) return;

  box.innerHTML = `
    <h3>${zone.title}</h3>
    <ul>${zone.steps.map((s) => `<li>${s}</li>`).join("")}</ul>
    <pre class="term-out">${zone.sampleCode.replace(/</g, "&lt;")}</pre>
  `;
}