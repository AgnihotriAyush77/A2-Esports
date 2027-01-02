(() => {
  const tiers = [
    { fee: 15, name: "BRONZE", className: "", first: 45, second: 40, third: 30, total: 180 },
    { fee: 30, name: "SILVER", className: "featured", first: 90, second: 80, third: 60, total: 360 },
    { fee: 50, name: "GOLD", className: "", first: 150, second: 133, third: 100, total: 600 }
  ];
  const root = document.getElementById("tierGrid");
  root.innerHTML = tiers.map(t => `
    <article class="tier-card ${t.className}">
      <span class="tier-kicker">${t.fee === 30 ? "★ MOST POPULAR · " : ""}${t.name} SCRIMS / 12 SQUADS</span>
      <h3>${t.name} TIER</h3><div class="tier-price">₹${t.fee}<small> / team</small></div>
      <p class="sub">48 PLAYERS · 4 PER SQUAD</p><div class="tier-line"></div>
      <div class="prize-list"><div>🥇 1st place <b>₹${t.first}</b></div><div>🥈 2nd place <b>₹${t.second}</b></div><div>🥉 3rd place <b>₹${t.third}</b></div></div>
      <button class="button tier-select" data-fee="${t.fee}">Choose this tier <span>↗</span></button>
    </article>`).join("");
  root.querySelectorAll(".tier-select").forEach(btn => btn.addEventListener("click", () => {
    document.getElementById("entryFee").value = btn.dataset.fee;
    document.getElementById("entryFee").dispatchEvent(new Event("change"));
    document.getElementById("register").scrollIntoView({ behavior: "smooth" });
  }));
  const toggle = document.querySelector(".menu-toggle"), nav = document.querySelector(".nav");
  toggle.addEventListener("click", () => { const open = nav.classList.toggle("open"); toggle.setAttribute("aria-expanded", String(open)); });
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));
  document.getElementById("year").textContent = new Date().getFullYear();
  const promo = document.getElementById("popularPromo");
  const closePromo = () => { promo.hidden = true; };
  window.setTimeout(() => { promo.hidden = false; }, 900);
  document.getElementById("promoClose").addEventListener("click", closePromo);
  document.getElementById("promoLater").addEventListener("click", closePromo);
  promo.addEventListener("click", event => { if (event.target === promo) closePromo(); });
  document.getElementById("promoChoose").addEventListener("click", () => {
    document.getElementById("entryFee").value = "30";
    document.getElementById("entryFee").dispatchEvent(new Event("change"));
    closePromo();
    document.getElementById("register").scrollIntoView({ behavior: "smooth" });
  });
  const config = window.A2_SITE_CONFIG || {};
  const email = config.contactEmail;
  if (email && email !== "contact@example.com") {
    const link = document.getElementById("contactEmail"); link.href = "mailto:" + email;
  }
})();