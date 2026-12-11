export function renderPhishingTool(container) {
  container.innerHTML = `
    <div class="tool-box">
      <div class="tool-row">
        <input id="urlScanInput" class="tool-input" type="text" placeholder="Paste a URL to check structure (e.g. https://example.com/login)" />
        <button id="urlScanBtn" class="tool-btn" type="button">Scan Link</button>
      </div>
      <div class="tool-output" id="urlScanOutput">Enter any URL to inspect protocol, domain, and common red flags.</div>
    </div>
  `;

  const inputEl = container.querySelector("#urlScanInput");
  const outEl = container.querySelector("#urlScanOutput");

  container.querySelector("#urlScanBtn").onclick = () => {
    const raw = inputEl.value.trim();
    if (!raw) {
      outEl.textContent = "Please paste a URL first.";
      return;
    }

    let parsed;
    try {
      parsed = new URL(raw.startsWith("http") ? raw : `https://${raw}`);
    } catch {
      outEl.textContent = "Invalid URL format.";
      return;
    }

    const flags = [];
    if (parsed.protocol !== "https:") flags.push("Not using HTTPS");
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(parsed.hostname)) flags.push("Uses raw IP address instead of domain");
    if (parsed.hostname.split(".").length >= 4) flags.push("Multiple subdomains detected");
    if (parsed.hostname.includes("xn--")) flags.push("Punycode / lookalike domain characters");
    if (/(login|verify|secure|update|wallet|account)/i.test(parsed.pathname + parsed.hostname)) {
      flags.push("Contains sensitive action keywords — verify official domain carefully");
    }

    const level = flags.length >= 2 ? "Elevated Caution" : flags.length === 1 ? "Moderate Caution" : "Basic Structure Looks Normal";
    outEl.innerHTML = `
      <strong>Domain:</strong> ${parsed.hostname} • <strong>Signal:</strong> ${level}
      <p style="margin-top:6px;">${flags.length ? "Notes: " + flags.join(" | ") : "No obvious structural red flags found. Always double-check trusted sources."}</p>
    `;
  };
}