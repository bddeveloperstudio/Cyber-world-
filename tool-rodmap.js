const NOTES = [
  { title: "Linux File & Permission Check", cmd: "ls -la && chmod 600 secret.txt" },
  { title: "Network & Listening Ports", cmd: "ss -tulnp || netstat -tulnp" },
  { title: "HTTP Response Headers Check", cmd: "curl -I https://example.com" },
  { title: "Account & Lab Ownership", cmd: "JS SignalCraft • Owner: Zakir" }
];

export function renderRoadmapTool(container) {
  container.innerHTML = `
    <div class="cheat-grid">
      ${NOTES.map((n) => `
        <div class="cheat-item">
          <strong>${n.title}</strong>
          <code>${n.cmd}</code>
        </div>
      `).join("")}
    </div>
  `;
}