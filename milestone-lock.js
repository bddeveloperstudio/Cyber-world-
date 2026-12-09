export function createMilestoneController({
  getState,
  onSaveMilestone,
  onHudRefresh
}) {
  function wipeLockedDraft(reason) {
    const st = getState();
    if (!st.terminalLocked) return;
    const input = document.getElementById("buildCodeInput");
    if (input) input.value = "";
    st.terminalLocked = false;
    document.getElementById("buildBox")?.classList.add("hidden");
    alert(`${reason} — টার্মিনাল লক অবস্থায় বের হওয়ায় প্রজেক্টের কোড মুছে গেছে!`);
  }

  function renderMilestonePanel() {
    const st = getState();
    const info = document.getElementById("milestoneInfo");
    const status = document.getElementById("milestoneStatus");
    if (!info || !status) return;

    const isMilestone = st.level % 10 === 0;
    info.textContent = isMilestone
      ? `আপনি লেভেল ${st.level} মাইলস্টোনে আছেন! নিজে থেকে একটি টুলস/প্রজেক্ট তৈরি করুন।`
      : `বর্তমান লেভেল ${st.level}। প্রতি ১০ লেভেলে (১০, ২০, ৩০, ৪০, ৫০) নিজে থেকে টুলস/প্রজেক্ট বানাতে হবে।`;

    status.innerHTML = `<p>সম্পন্ন মাইলস্টোন: ${
      st.completedMilestones.length ? st.completedMilestones.join(", ") : "এখনো নেই"
    }</p>`;
  }

  function bindMilestoneEvents() {
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && getState().terminalLocked) {
        wipeLockedDraft("ট্যাব/অ্যাপ পরিবর্তন করেছেন");
      }
    });

    document.getElementById("startBuildBtn")?.addEventListener("click", () => {
      getState().terminalLocked = true;
      document.getElementById("buildBox")?.classList.remove("hidden");
      const input = document.getElementById("buildCodeInput");
      if (input) input.value = "";
    });

    document.getElementById("abortBuildBtn")?.addEventListener("click", () => {
      wipeLockedDraft("আপনি বিল্ড বাতিল করে বের হয়েছেন");
    });

    document.getElementById("submitBuildBtn")?.addEventListener("click", async () => {
      const st = getState();
      const input = document.getElementById("buildCodeInput");
      const codeVal = (input?.value || "").trim();
      if (codeVal.length < 10) return alert("অন্তত ১০ অক্ষরের কার্যকর কোড লিখুন");

      st.terminalLocked = false;
      document.getElementById("buildBox")?.classList.add("hidden");
      if (input) input.value = "";

      const tag = `L${st.level}-${st.activeZone.toUpperCase()}`;
      if (!st.completedMilestones.includes(tag)) {
        st.completedMilestones.push(tag);
      }

      if (typeof onSaveMilestone === "function") {
        await onSaveMilestone({ tag, codeVal, completedMilestones: st.completedMilestones });
      }
      renderMilestonePanel();
      if (typeof onHudRefresh === "function") onHudRefresh();
      alert(`অভিনন্দন! ${tag} মাইলস্টোন সংরক্ষিত হয়েছে।`);
    });
  }

  return { wipeLockedDraft, renderMilestonePanel, bindMilestoneEvents };
}