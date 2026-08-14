const partyDate = new Date("2026-12-13T15:00:00");

const $ = (selector) => document.querySelector(selector);

function updateCountdown() {
  let timeLeft = Math.max(0, partyDate - Date.now());

  const units = [86400000, 3600000, 60000, 1000];
  const ids = ["days", "hours", "minutes", "seconds"];

  units.forEach((unit, index) => {
    const value = Math.floor(timeLeft / unit);
    timeLeft %= unit;

    $("#" + ids[index]).textContent = String(value).padStart(2, "0");
  });
}

updateCountdown();
setInterval(updateCountdown, 1000);

for (let i = 0; i < 42; i++) {
  const sparkle = document.createElement("i");

  sparkle.className = "sparkle";
  sparkle.textContent = i % 3 === 0 ? "✦" : "·";
  sparkle.style.left = Math.random() * 100 + "%";
  sparkle.style.top = Math.random() * 100 + "%";
  sparkle.style.animationDelay = -Math.random() * 2 + "s";

  $("#sparkles").appendChild(sparkle);
}

function createConfetti(amount = 85) {
  const colors = ["#e9a4ad", "#a8cdd8", "#c8d8c4", "#ffffff", "#d9c46a"];

  for (let i = 0; i < amount; i++) {
    const piece = document.createElement("i");

    piece.className = "confetto";
    piece.style.left = 43 + Math.random() * 14 + "%";
    piece.style.top = "-15px";
    piece.style.background = colors[i % colors.length];
    piece.style.setProperty("--x", (Math.random() - 0.5) * 950 + "px");
    piece.style.animationDelay = Math.random() * 0.35 + "s";

    $("#confetti").appendChild(piece);

    setTimeout(() => piece.remove(), 4200);
  }
}

$("#openButton").addEventListener("click", () => {
  $("#website").hidden = false;
  $("#cover").classList.add("hidden");

  createConfetti(105);
});

document.querySelectorAll(".team").forEach((button) => {
  button.addEventListener("click", () => {
    $("#predictionMessage").textContent = button.dataset.message;
    createConfetti(35);
  });
});

$("#calendarButton").addEventListener("click", () => {
  const start = "20261213T110000Z";
  const end = "20261213T150000Z";

  const url =
    "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    "&text=Our+Gender+Reveal+Party" +
    `&dates=${start}/${end}` +
    "&details=A+little+secret+is+waiting!" +
    "&location=Bloom+Garden%2C+25+Willow+Street";

  window.open(url, "_blank", "noopener");
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((element) => {
  observer.observe(element);
});