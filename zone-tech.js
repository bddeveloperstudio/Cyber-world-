export const techZone = {
  key: "tech",
  title: "Technology Zone (স্মার্টফোন থেকে রোবট পর্যন্ত — ৫০ লেভেল)",
  whyAndHow:
    "স্মার্টফোনের ভেতরে কী কী পার্টস আছে, কোনটার কাজ কী, এবং কীভাবে সেন্সর ও কন্ট্রোলার দিয়ে রোবটিক সিস্টেম তৈরি হয়—সব ধাপে ধাপে ব্যাখ্যা।",
  finalRank: "Hardware & Robotics Systems Architect (Level 50)",
  getLevelContent(level) {
    const lvl = Math.min(Math.max(Number(level) || 1, 1), 50);
    const phoneParts = [
      "SoC / Processor (CPU + GPU + NPU): মূল গণনা, অ্যাপ ও AI প্রসেসিং করে।",
      "RAM (LPDDR): চলমান অ্যাপ ও অস্থায়ী ডেটা দ্রুত ধরে রাখে।",
      "Storage (UFS / NVMe): অ্যাপ, ফাইল ও OS স্থায়ীভাবে সংরক্ষণ করে।",
      "Battery & PMIC: বিদ্যুৎ সরবরাহ ও ভোল্টেজ/তাপ নিয়ন্ত্রণ করে।",
      "Modem & Antenna: 4G/5G, Wi-Fi ও Bluetooth সিগন্যাল আদান-প্রদান করে।",
      "Sensors (Gyro, Accelerometer, Proximity, Camera): পরিবেশ ও গতির ডেটা মাপে।"
    ];

    if (lvl <= 20) {
      return {
        level: lvl,
        stage: "স্মার্টফোনের ভেতরের যন্ত্রাংশ ও কাজ (Level 1–20)",
        guide: "ফোনের মূল হার্ডওয়্যার ব্লকগুলো কীভাবে একে অপরের সাথে যুক্ত থাকে।",
        bullets: phoneParts,
        code: `// স্মার্টফোন হার্ডওয়্যার সিগন্যাল ফ্লো (Level ${lvl})\nSensor -> PMIC/Bus -> SoC (CPU/NPU) -> RAM/Storage -> Display`
      };
    }
    if (lvl <= 38) {
      return {
        level: lvl,
        stage: "সেন্সর, মাইক্রোকন্ট্রোলার ও মোটর কন্ট্রোল (Level 21–38)",
        guide: "দূরত্ব/লাইট সেন্সর থেকে রিডিং নিয়ে মোটর ও সার্ভো নিয়ন্ত্রণ।",
        bullets: [
          "Ultrasonic / IR Sensor: সামনের দূরত্ব বা বাধা শনাক্ত করে।",
          "Motor Driver (H-Bridge): লো-পাওয়ার সিগন্যাল দিয়ে শক্তিশালী মোটর ঘুরায়।",
          "PID / Threshold Logic: স্থিতিশীল গতি ও দিক বজায় রাখে।"
        ],
        code: `function motorDecision(distanceCm) {\n  if (distanceCm < 20) return "TURN_RIGHT";\n  return "MOVE_FORWARD";\n}`
      };
    }
    return {
      level: lvl,
      stage: "অটোনোমাস রোবট আর্কিটেকচার (Level 39–50)",
      guide: "সেন্সর ফিউশন, সেফটি ইন্টারলক ও মিশন কন্ট্রোলসহ পূর্ণাঙ্গ রোবট লজিক।",
      bullets: [
        "Perception Layer: ক্যামেরা ও সেন্সর থেকে ডেটা সংগ্রহ।",
        "Control Layer: রুট ও সেফটি সিদ্ধান্ত গ্রহণ।",
        "Actuation & Failsafe: ব্যাটারি বা সিগন্যাল সমস্যায় নিরাপদ স্টপ।"
      ],
      code: `function robotController(battery, obstacleDist) {\n  if (battery < 10) return "RETURN_TO_DOCK";\n  if (obstacleDist < 25) return "AVOID_OBSTACLE";\n  return "EXECUTE_MISSION";\n}`
    };
  }
};