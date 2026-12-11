const CHALLENGES = [
  {
    id: 1,
    title: "Level 1: Base64 Clue",
    prompt: "Decode this Base64 string to find the flag: SlNTY3JhZnR7QkFTRTY0X0xBQn0=",
    hint: "Base64 strings often end with '=' and can be decoded in browser or tool-inspector.",
    answer: "JSSCraft{BASE64_LAB}",
    fix: "Never treat encoded strings as encryption; always use proper keys and server checks."
  },
  {
    id: 2,
    title: "Level 2: Owner Attribution Check",
    prompt: "Enter the lab owner tag in format JSSCraft{OWNER_ZAKIR} to complete this check.",
    hint: "Check the exact spelling of the lab owner: ZAKIR.",
    answer: "JSSCraft{OWNER_ZAKIR}",
    fix: "Keep ownership and integrity metadata clear on your public tools."
  }
];

export function renderCtfTool(container) {
  let current = CHALLENGES[0];

  container.innerHTML = `
    <div class="tool-box">
      <div class="tool-row" id="ctfLevelBtns"></div>
      <div class="tool-output" id="ctfPromptBox"></div>
      <div class="tool-row">
        <input id="ctfFlagInput" class="tool-input" type="text" placeholder="Enter flag e.g. JSSCraft{...}" />
        <button id="ctfHintBtn" class="btn-ghost" type="button">Hint</button>
        <button id="ctfCheckBtn" class="tool-btn" type="button">Verify Flag</button>
      </div>
      <div class="tool-output" id="ctfResultBox">Select a challenge and submit the flag.</div>
    </div>
  `;

  const btnsWrap = container.querySelector("#ctfLevelBtns");
  const promptBox = container.querySelector("#ctfPromptBox");
  const inputEl = container.querySelector("#ctfFlagInput");
  const resultBox = container.querySelector("#ctfResultBox");

  function loadLevel(ch) {
    current = ch;
    promptBox.innerHTML = `<strong>${ch.title}</strong><p style="margin-top:6px;">${ch.prompt}</p>`;
    inputEl.value = "";
    resultBox.textContent = "Waiting for flag submission...";
  }

  CHALLENGES.forEach((ch) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "ws-tab";
    b.textContent = ch.title;
    b.onclick = () => loadLevel(ch);
    btnsWrap.appendChild(b);
  });

  container.querySelector("#ctfHintBtn").onclick = () => {
    resultBox.textContent = `Hint: ${current.hint}`;
  };

  container.querySelector("#ctfCheckBtn").onclick = () => {
    const val = inputEl.value.trim();
    if (val === current.answer) {
      resultBox.innerHTML = `<strong style="color:#16c784;">✓ Flag Accepted!</strong><p style="margin-top:4px;">Lesson: ${current.fix}</p>`;
    } else {
      resultBox.innerHTML = `<strong style="color:#f87171;">✕ Not quite right.</strong> Try the Hint button or check formatting.`;
    }
  };

  loadLevel(current);
}