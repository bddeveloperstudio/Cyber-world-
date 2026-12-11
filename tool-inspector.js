async function sha256Text(text) {
  const buf = new TextEncoder().encode(text);
  const hashBuf = await crypto.subtle.digest("SHA-256", buf);
  return Array.from(new Uint8Array(hashBuf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function renderInspectorTool(container) {
  container.innerHTML = `
    <div class="tool-box">
      <div class="tool-row">
        <input id="pwInput" class="tool-input" type="text" placeholder="Type a sample password to test strength locally..." />
      </div>
      <div class="tool-output" id="pwResult">Password strength &amp; entropy will appear here (100% local).</div>

      <hr style="border:0;border-top:1px solid rgba(148,163,184,0.16);" />

      <div class="tool-row">
        <textarea id="hashTextInput" class="tool-textarea" rows="2" placeholder="Enter text for SHA-256 or Base64..."></textarea>
      </div>
      <div class="tool-row">
        <button id="shaBtn" class="tool-btn" type="button">SHA-256 Hash</button>
        <button id="b64EncBtn" class="btn-ghost" type="button">Base64 Encode</button>
        <button id="b64DecBtn" class="btn-ghost" type="button">Base64 Decode</button>
      </div>
      <div class="tool-output" id="hashResult">Hash or encoded/decoded text will appear here.</div>
    </div>
  `;

  const pwInput = container.querySelector("#pwInput");
  const pwResult = container.querySelector("#pwResult");
  const hashTextInput = container.querySelector("#hashTextInput");
  const hashResult = container.querySelector("#hashResult");

  pwInput.addEventListener("input", () => {
    const pw = pwInput.value;
    if (!pw) {
      pwResult.textContent = "Password strength & entropy will appear here (100% local).";
      return;
    }
    let pool = 0;
    if (/[a-z]/.test(pw)) pool += 26;
    if (/[A-Z]/.test(pw)) pool += 26;
    if (/[0-9]/.test(pw)) pool += 10;
    if (/[^a-zA-Z0-9]/.test(pw)) pool += 32;

    const entropy = pool > 0 ? Math.round(pw.length * Math.log2(pool)) : 0;
    const rating = entropy >= 75 ? "Strong" : entropy >= 45 ? "Moderate" : "Weak";
    pwResult.textContent = `Length: ${pw.length} chars • Estimated Entropy: ${entropy} bits • Rating: ${rating}`;
  });

  container.querySelector("#shaBtn").onclick = async () => {
    const txt = hashTextInput.value;
    hashResult.textContent = `SHA-256: ${await sha256Text(txt)}`;
  };

  container.querySelector("#b64EncBtn").onclick = () => {
    try {
      const bytes = new TextEncoder().encode(hashTextInput.value);
      let bin = "";
      bytes.forEach((b) => { bin += String.fromCharCode(b); });
      hashResult.textContent = `Base64: ${btoa(bin)}`;
    } catch {
      hashResult.textContent = "Unable to encode input.";
    }
  };

  container.querySelector("#b64DecBtn").onclick = () => {
    try {
      const bin = atob(hashTextInput.value.trim());
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      hashResult.textContent = `Decoded: ${new TextDecoder().decode(bytes)}`;
    } catch {
      hashResult.textContent = "Invalid Base64 string.";
    }
  };
}