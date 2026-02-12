const startBtn = document.getElementById("startBtn") as HTMLButtonElement;
const intro = document.getElementById("intro")!;
const slideshow = document.getElementById("slideshow")!;
const finalScreen = document.getElementById("final")!;
const successScreen = document.getElementById("success")!;
const yesBtn = document.getElementById("yesBtn")!;
const noBtn = document.getElementById("noBtn")!;
const slides = document.querySelectorAll(".slide");
document.querySelectorAll(".sticker").forEach((sticker) => {
  const rotation = Math.random() * 30 - 15;
  (sticker as HTMLElement).style.transform = `rotate(${rotation}deg)`;
});

let currentSlide = 0;

function showScreen(screen: HTMLElement) {
  document.querySelectorAll(".screen").forEach((s) => {
    s.classList.add("hidden");
    s.classList.remove("active");
  });

  screen.classList.remove("hidden");
  screen.classList.add("active");
}

startBtn.addEventListener("click", () => {
  showScreen(slideshow);
  startSlideshow();
});

function startSlideshow() {
  const interval = setInterval(() => {
    slides[currentSlide].classList.remove("active");
    currentSlide++;

    if (currentSlide >= slides.length) {
      clearInterval(interval);
      setTimeout(() => showScreen(finalScreen), 1500);
      return;
    }

    slides[currentSlide].classList.add("active");

    const img = slides[currentSlide].querySelector("img") as HTMLElement;

    if (img) {
      img.style.transform = `rotate(${Math.random() * 8 - 4}deg)`;
    }

    const stickers = slides[currentSlide].querySelectorAll(".sticker");
    stickers.forEach((sticker) => {
      const rotation = Math.random() * 20 - 10;
      const scale = 0.9 + Math.random() * 0.3;
      (sticker as HTMLElement).style.transform =
        `rotate(${rotation}deg) scale(${scale})`;
    });
  }, 3000);
}

let moveCount = 0;

noBtn.addEventListener("mouseenter", () => {
  const btnRect = noBtn.getBoundingClientRect();

  const maxX = window.innerWidth - btnRect.width - 40;
  const maxY = window.innerHeight - btnRect.height - 40;

  const newX = Math.random() * maxX;
  const newY = Math.random() * maxY;

  noBtn.style.position = "fixed";
  noBtn.style.left = `${newX}px`;
  noBtn.style.top = `${newY}px`;

  moveCount++;

  // Cada vez que intenta tocarlo se vuelve más dramático 😈
  if (moveCount > 5) {
    noBtn.innerText = "¿Segura? 😏";
  }
  if (moveCount > 10) {
    noBtn.innerText = "Piénsalo bien 😌";
  }

  yesBtn.style.transform = `scale(${1 + moveCount * 0.05})`;
  yesBtn.style.transition = "transform 0.3s ease";
});

yesBtn.addEventListener("click", () => {
  showScreen(successScreen);
  createHearts();
});

function createHearts() {
  const container = document.getElementById("hearts-container")!;
  for (let i = 0; i < 30; i++) {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = Math.random() * 3 + 2 + "s";
    heart.innerText = "❤️";
    container.appendChild(heart);
  }
}

const finalSticker = document.getElementById("finalSticker");

if (finalSticker) {
  finalSticker.addEventListener("click", () => {
    finalSticker.classList.add("excited");

    const message = document.createElement("div");
    message.innerText = "¡Elige que sí! 🥹";
    message.style.position = "absolute";
    message.style.bottom = "15%";
    message.style.left = "10%";
    message.style.fontFamily = "Caveat, cursive";
    message.style.fontSize = "1.5rem";
    message.style.color = "#d86f8b";

    document.getElementById("final")?.appendChild(message);
  });
}
