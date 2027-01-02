(() => {
  const prizes = {
    15: { label: "Bronze", first: 45, second: 40, third: 30, total: 180 },
    30: { label: "Silver", first: 90, second: 80, third: 60, total: 360 },
    50: { label: "Gold", first: 150, second: 133, third: 100, total: 600 }
  };
  const form = document.getElementById("registrationForm");
  const steps = [...document.querySelectorAll(".form-step")];
  const indicators = [...document.querySelectorAll("[data-step-indicator]")];
  const playersRoot = document.getElementById("playersFields");
  const feeSelect = document.getElementById("entryFee");
  let currentStep = 1;

  const escape = window.A2Validation.escape;
  function makePlayers() {
    playersRoot.innerHTML = Array.from({ length: 4 }, (_, index) => `
      <section class="player-card">
        <div class="player-card-head"><strong>PLAYER 0${index + 1}</strong><span>${index === 0 ? "TEAM LEADER" : "SQUAD MEMBER"}</span></div>
        <div class="field-grid">
          <label>FREE FIRE UID<input name="player${index + 1}Uid" inputmode="numeric" placeholder="Numeric player UID" required></label>
          <label>IN-GAME NAME (IGN)<input name="player${index + 1}Ign" maxlength="30" placeholder="Your in-game name" required></label>
          <label>REAL FULL NAME<input name="player${index + 1}RealName" maxlength="60" placeholder="Player's real name" required></label>
          <label>PLAYER ROLE <span class="optional">(OPTIONAL)</span><select name="player${index + 1}Role"><option value="">Select role</option><option>Rusher</option><option>Sniper</option><option>Support</option><option>IGL</option></select></label>
        </div>
      </section>`).join("");
  }
  makePlayers();

  function setStep(number) {
    currentStep = number;
    steps.forEach(el => el.classList.toggle("active", Number(el.dataset.step) === number));
    indicators.forEach(el => el.classList.toggle("active", Number(el.dataset.stepIndicator) <= number));
    document.querySelector("#register").scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function errorFor(step, message) {
    steps[step - 1].querySelector(".form-error").textContent = message;
  }
  function values() { return Object.fromEntries(new FormData(form).entries()); }
  function validateTeam() {
    const v = values();
    if (!v.teamName || !v.leaderName || !v.contact || !v.entryFee || !v.timeSlot) return "Complete every required team detail.";
    if (!window.A2Validation.phone(v.contact)) return "Enter a valid 10-digit Indian mobile number.";
    if (v.whatsapp && !window.A2Validation.phone(v.whatsapp)) return "Enter a valid 10-digit WhatsApp number or leave it blank.";
    return "";
  }
  function validatePlayers() {
    const v = values();
    const uids = [];
    for (let i = 1; i <= 4; i++) {
      if (!v[`player${i}Uid`] || !v[`player${i}Ign`] || !v[`player${i}RealName`]) return "Complete UID, IGN, and real name for all four players.";
      if (!window.A2Validation.uid(v[`player${i}Uid`])) return `Player ${i}: UID must contain 5–20 digits.`;
      uids.push(v[`player${i}Uid`].trim());
    }
    if (new Set(uids).size !== 4) return "Each player must have a unique Free Fire UID.";
    return "";
  }
  function payload() {
    const v = values();
    return {
      teamName: v.teamName.trim(), leaderName: v.leaderName.trim(),
      contact: v.contact.trim(), whatsapp: v.whatsapp.trim(),
      entryFee: Number(v.entryFee), entryTier: prizes[v.entryFee].label,
      timeSlot: v.timeSlot,
      players: Array.from({ length: 4 }, (_, i) => ({
        uid: v[`player${i + 1}Uid`].trim(), ign: v[`player${i + 1}Ign`].trim(),
        realName: v[`player${i + 1}RealName`].trim(),
        role: v[`player${i + 1}Role`] || ""
      })),
      status: "PENDING VERIFICATION",
      submittedAt: new Date().toISOString()
    };
  }
  function review() {
    const data = payload(), p = prizes[data.entryFee];
    const fields = [
      ["TEAM NAME", data.teamName], ["TEAM LEADER", data.leaderName],
      ["CONTACT NUMBER", data.contact], ["WHATSAPP", data.whatsapp || "Not provided"],
      ["ENTRY CATEGORY", `${data.entryTier} · ₹${data.entryFee} per team`],
      ["PREFERRED TIME", data.timeSlot], ["LOBBY PRIZE POOL", `₹${p.first} / ₹${p.second} / ₹${p.third}`]
    ];
    document.getElementById("reviewSummary").innerHTML =
      fields.map(([label, value]) => `<div class="review-item"><small>${escape(label)}</small><strong>${escape(value)}</strong></div>`).join("") +
      data.players.map((player, i) => `<div class="review-player"><h4>PLAYER 0${i + 1} ${i === 0 ? "· TEAM LEADER" : ""}</h4><p>UID: ${escape(player.uid)}<br>IGN: ${escape(player.ign)}<br>Real name: ${escape(player.realName)}<br>Role: ${escape(player.role || "Not specified")}</p></div>`).join("");
  }
  document.querySelectorAll(".form-next").forEach(button => button.addEventListener("click", () => {
    if (currentStep === 1) {
      const error = validateTeam();
      if (error) return errorFor(1, error);
      errorFor(1, "");
      setStep(2);
    } else if (currentStep === 2) {
      const error = validatePlayers();
      if (error) return errorFor(2, error);
      errorFor(2, ""); review(); setStep(3);
    }
  }));
  document.querySelectorAll(".form-back").forEach(button => button.addEventListener("click", () => setStep(Math.max(1, currentStep - 1))));
  feeSelect.addEventListener("change", () => {
    const p = prizes[feeSelect.value];
    document.getElementById("tierSummary").textContent = p
      ? `${p.label} lobby · 12 teams · Total collection ₹${p.total} · Prizes: 1st ₹${p.first}, 2nd ₹${p.second}, 3rd ₹${p.third}. Entry fee is per team.`
      : "Select an entry category to see its prize breakdown.";
  });
  form.addEventListener("submit", async event => {
    event.preventDefault();
    const error = !form.elements.consent.checked ? "Please confirm the details and scrim rules before submitting." : "";
    if (error) return errorFor(3, error);
    const button = document.getElementById("submitButton");
    button.disabled = true; button.textContent = "Submitting…";
    try {
      const result = await window.A2GoogleForm.submit(payload());
      const reference = "A2-" + Date.now().toString(36).toUpperCase();
      document.getElementById("successRef").textContent = reference;
      const panel = document.getElementById("successPanel");
      panel.querySelector(".status-pill").textContent = result.submitted ? "● SUBMITTED · PENDING VERIFICATION" : "● DEMO ONLY · NOT SENT";
      panel.querySelector(".success-copy").textContent = result.submitted
        ? "Your application was accepted by the configured endpoint. A2 Esports staff must still verify your details and contact the team leader about payment."
        : "Demo mode: no Google Form was submitted and staff have not received this application. Configure the integration before using this website for real registrations.";
      document.getElementById("registrationForm").hidden = true;
      panel.hidden = false;
      panel.scrollIntoView({ behavior: "smooth", block: "center" });
    } catch (err) {
      errorFor(3, err.message || "Could not submit. Please try again later.");
      button.disabled = false; button.innerHTML = 'Submit application <span>↗</span>';
    }
  });
})();