export function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function getRankTitle(level) {
  if (level >= 50) return "Master Cyber Architect (Level 50)";
  if (level >= 35) return "Senior Security & Systems Builder";
  if (level >= 20) return "Tactical Operative";
  if (level >= 10) return "Field Initiated";
  return "Trainee";
}

export function enableAntiCopyGuards() {
  document.addEventListener("copy", (e) => e.preventDefault());
  document.addEventListener("paste", (e) => e.preventDefault());
  document.addEventListener("contextmenu", (e) => e.preventDefault());
}

export function startMatrixBackground(canvasId = "matrixBg", toggleId = "toggleMatrix") {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const drops = Array(Math.floor(canvas.width / 16)).fill(1);

  setInterval(() => {
    if (!document.getElementById(toggleId)?.checked) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }
    ctx.fillStyle = "rgba(7, 11, 18, 0.08)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#22d3ee";
    ctx.font = "14px monospace";
    drops.forEach((y, i) => {
      const ch = Math.random() > 0.5 ? "1" : "0";
      ctx.fillText(ch, i * 16, y * 16);
      drops[i] = y * 16 > canvas.height && Math.random() > 0.975 ? 0 : y + 1;
    });
  }, 50);
}