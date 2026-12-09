import { escapeHtml } from "./ui-security.js";

export function pickFiveQuestions(allQuestions, level, usedQuestionIds) {
  const levelPool = allQuestions.filter((q) => q.level === level);
  const pool = levelPool.length >= 5 ? levelPool : allQuestions;

  let unused = pool.filter((q) => !usedQuestionIds.includes(q.id));
  if (unused.length < 5) {
    const poolIds = new Set(pool.map((q) => q.id));
    usedQuestionIds = usedQuestionIds.filter((id) => !poolIds.has(id));
    unused = [...pool];
  }

  const picked = unused.sort(() => 0.5 - Math.random()).slice(0, 5);
  return { picked, nextUsedIds: usedQuestionIds };
}

export function openLevelQuiz({
  allQuestions,
  level,
  usedQuestionIds,
  onComplete
}) {
  const { picked, nextUsedIds } = pickFiveQuestions(allQuestions, level, usedQuestionIds);
  const box = document.getElementById("quizBox");
  if (!box) return;

  box.classList.remove("hidden");
  box.innerHTML =
    picked
      .map(
        (item, idx) => `<div class="post-card">
          <p><strong>${idx + 1}. ${escapeHtml(item.q)}</strong></p>
          ${item.opts
            .map(
              (o, i) =>
                `<label><input type="radio" name="q${idx}" value="${i}"> ${escapeHtml(o)}</label>`
            )
            .join("")}
        </div>`
      )
      .join("") + `<button id="submitQuizBtn" type="button">৫টি প্রশ্নের উত্তর জমা দিন</button>`;

  document.getElementById("submitQuizBtn").addEventListener("click", async () => {
    let score = 0;
    picked.forEach((item, idx) => {
      const sel = document.querySelector(`input[name="q${idx}"]:checked`);
      if (sel && Number(sel.value) === item.ans) score++;
    });

    const updatedUsedIds = [...nextUsedIds];
    picked.forEach((item) => {
      if (!updatedUsedIds.includes(item.id)) updatedUsedIds.push(item.id);
    });

    const passed = score >= 3;
    const nextLevel = passed ? Math.min(level + 1, 50) : Math.max(level - 1, 1);

    box.classList.add("hidden");
    if (typeof onComplete === "function") {
      await onComplete({ passed, score, nextLevel, usedQuestionIds: updatedUsedIds });
    }
  });
}