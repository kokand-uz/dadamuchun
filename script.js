
// LOADING
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader").classList.add("hide");
  }, 1300);
});

// FLOATING GOLD PARTICLES
const particles = document.getElementById("particles");

for (let i = 0; i < 35; i++) {
  const star = document.createElement("div");
  star.className = "particle";
  star.textContent = Math.random() > 0.5 ? "✦" : "•";

  star.style.left = Math.random() * 100 + "%";
  star.style.animationDuration = (5 + Math.random() * 10) + "s";
  star.style.animationDelay = Math.random() * 8 + "s";
  star.style.fontSize = (8 + Math.random() * 13) + "px";

  particles.appendChild(star);
}

// GIFT
function openGift() {
  const message = document.getElementById("giftMessage");
  const box = document.getElementById("giftBox");

  message.classList.add("show");
  box.textContent = "💝";

  message.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });

  createConfetti();
}

// CONFETTI
function createConfetti() {
  const container = document.getElementById("confetti");

  for (let i = 0; i < 100; i++) {
    const piece = document.createElement("div");

    piece.className = "confetti-piece";
    piece.style.left = Math.random() * 100 + "%";
    piece.style.background =
      ["#e8bd68", "#fff0bc", "#ffffff", "#b37b2c"][
        Math.floor(Math.random() * 4)
      ];

    piece.style.animationDuration =
      (2 + Math.random() * 3) + "s";

    piece.style.animationDelay =
      Math.random() * 1.5 + "s";

    container.appendChild(piece);

    setTimeout(() => piece.remove(), 6000);
  }
}

// GIFT BOX CLICK
document.getElementById("giftBox").addEventListener("click", openGift);

// SCROLL REVEAL
const revealElements = document.querySelectorAll(
  ".quality-card, .photo, .about-card, .gift-message"
);

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, { threshold: 0.15 });

revealElements.forEach(el => {
  el.style.opacity = "0";
  el.style.transform = "translateY(30px)";
  el.style.transition = "all .8s ease";
  observer.observe(el);
});
