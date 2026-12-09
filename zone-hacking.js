const TOOL_POOL = [
  { name: "Nmap", use: "পোর্ট ও সার্ভিস স্ক্যানিং" },
  { name: "Wireshark", use: "প্যাকেট ক্যাপচার ও নেটওয়ার্ক অ্যানালাইসিস" },
  { name: "Burp Suite", use: "ওয়েব রিকোয়েস্ট ইন্টারসেপ্ট ও অডিট" },
  { name: "OWASP ZAP", use: "ওয়েব অ্যাপ্লিকেশন ভালনারেবিলিটি চেক" },
  { name: "Gobuster", use: "ডিরেক্টরি ও এন্ডপয়েন্ট ডিসকভারি" },
  { name: "Nikto", use: "ওয়েব সার্ভার কনফিগারেশন স্ক্যান" },
  { name: "OpenSSL", use: "TLS/SSL সার্টিফিকেট ও সাইফার যাচাই" },
  { name: "Curl", use: "HTTP হেডার ও API রেসপন্স যাচাই" },
  { name: "Netcat", use: "সকেট কানেকশন ও ব্যানার টেস্টিং" },
  { name: "Lynis", use: "সিস্টেম হার্ডেনিং অডিট" },
  { name: "Hashcat", use: "হ্যাশ স্ট্রেংথ ও পাসওয়ার্ড পলিসি টেস্ট" },
  { name: "John the Ripper", use: "দুর্বল হ্যাশ অডিটিং" },
  { name: "Fail2Ban", use: "ব্রুট-ফোর্স লগইন স্বয়ংক্রিয় ব্লক" },
  { name: "Snort", use: "নেটওয়ার্ক IDS অ্যালার্ট ও রুলস" },
  { name: "Suricata", use: "রিয়েল-টাইম নেটওয়ার্ক থ্রেট মনিটরিং" },
  { name: "SQLMap", use: "SQL ইনজেকশন দুর্বলতা যাচাই (ল্যাবে)" },
  { name: "Metasploit", use: "ভালনারেবিলিটি ভেরিফিকেশন ল্যাব" },
  { name: "Volatility", use: "মেমোরি ফরেনসিক ও প্রসেস বিশ্লেষণ" },
  { name: "Autopsy", use: "ডিজিটাল ফরেনসিক কেস ও টাইমলাইন" },
  { name: "Tcpdump", use: "কমান্ড-লাইন নেটওয়ার্ক প্যাকেট ট্রেস" }
];

export const hackingZone = {
  key: "hacking",
  title: "Ethical Hacking Zone (ডিফেন্স, ল্যাব ও ১০-টুলস ধাপ — ৫০ লেভেল)",
  whyAndHow:
    "ইথিক্যাল হ্যাকিং ব্যবহার করা হয় দুর্বলতা আগে থেকে খুঁজে সিস্টেম সুরক্ষিত করতে। সর্বদা অনুমোদিত ল্যাব বা নিজস্ব পরিবেশে ব্যবহার করতে হবে।",
  finalRank: "Master Ethical Security Specialist (Level 50)",
  getLevelContent(level) {
    const lvl = Math.min(Math.max(Number(level) || 1, 1), 50);

    if (lvl <= 10) {
      return {
        level: lvl,
        stage: "কেন ও কীভাবে ব্যবহার করবেন (Level 1–10)",
        guide: "ঝুঁকি কমানো, অনুমোদিত ল্যাব তৈরি এবং ডিফেন্সিভ মানসিকতা গঠন।",
        code: `# Rule 01: শুধুমাত্র অনুমোদিত ল্যাব/টার্গেটে অনুশীলন করুন\n# Rule 02: প্রতিটি দুর্বলতার সাথে সমাধান (Fix) রিপোর্ট করুন`
      };
    }

    const startIdx = ((lvl - 11) * 10) % TOOL_POOL.length;
    const tenTools = [];
    for (let i = 0; i < 10; i++) {
      const item = TOOL_POOL[(startIdx + i) % TOOL_POOL.length];
      tenTools.push({
        name: `${i + 1}. ${item.name}`,
        desc: item.use,
        cmd: `${item.name.toLowerCase().split(" ")[0]} --help # lab usage for Level ${lvl}`
      });
    }

    return {
      level: lvl,
      stage: `লেভেল ${lvl} — ১০টি সিকিউরিটি টুলস ও ব্যবহার`,
      guide: "এই লেভেলে ১০টি টুলসের পরিচিতি, কাজ ও নিরাপদ ল্যাব ব্যবহারের কমান্ড দেওয়া হলো।",
      tools: tenTools
    };
  }
};