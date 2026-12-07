const surpriseButton = document.querySelector("#surprise-button");
const surpriseMessage = document.querySelector("#surprise-message");

surpriseButton.addEventListener("click", () => {
  const isRevealed = !surpriseMessage.hidden;
  surpriseMessage.hidden = isRevealed;
  surpriseButton.setAttribute("aria-expanded", String(!isRevealed));
  surpriseButton.innerHTML = isRevealed
    ? 'A little surprise <span aria-hidden="true">✦</span>'
    : 'Sending you love <span aria-hidden="true">♥</span>';

  if (!isRevealed && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    for (let i = 0; i < 24; i += 1) {
      const heart = document.createElement("span");
      heart.className = "heart-confetti";
      heart.setAttribute("aria-hidden", "true");
      heart.textContent = i % 3 === 0 ? "✦" : "♥";
      heart.style.left = `${Math.random() * 100}vw`;
      heart.style.setProperty("--size", `${12 + Math.random() * 17}px`);
      heart.style.setProperty("--duration", `${2 + Math.random() * 1.8}s`);
      heart.style.setProperty("--sway", `${Math.random() * 100 - 50}px`);
      document.body.append(heart);
      heart.addEventListener("animationend", () => heart.remove(), { once: true });
    }
  }
});
