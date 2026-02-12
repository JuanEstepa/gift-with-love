var startBtn = document.getElementById("startBtn");
var intro = document.getElementById("intro");
var slideshow = document.getElementById("slideshow");
var finalScreen = document.getElementById("final");
var successScreen = document.getElementById("success");
var yesBtn = document.getElementById("yesBtn");
var noBtn = document.getElementById("noBtn");
var slides = document.querySelectorAll(".slide");
var gif = document.getElementById("finalSticker");

setInterval(function() {
  gif.src = gif.src;
}, 4000); // duración aproximada del gif

var currentSlide = 0;
function showScreen(screen) {
    document.querySelectorAll(".screen").forEach(function (s) {
        s.classList.add("hidden");
        s.classList.remove("active");
    });
    screen.classList.remove("hidden");
    screen.classList.add("active");
}
startBtn.addEventListener("click", function () {
    showScreen(slideshow);
    startSlideshow();
});
function startSlideshow() {
    var interval = setInterval(function () {
        slides[currentSlide].classList.remove("active");
        currentSlide++;
        if (currentSlide >= slides.length) {
            clearInterval(interval);
            setTimeout(function () { return showScreen(finalScreen); }, 1500);
            return;
        }
        slides[currentSlide].classList.add("active");
        var img = slides[currentSlide].querySelector("img");
        if (img) {
            img.style.transform = "rotate(".concat(Math.random() * 8 - 4, "deg)");
        }
        
    }, 3000);
}
var moveCount = 0;

noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("click", function (e) {
    e.preventDefault();
    moveNoButton();
});
noBtn.addEventListener("touchstart", function (e) {
    e.preventDefault();
    moveNoButton();
});

function moveNoButton() {
    var btnRect = noBtn.getBoundingClientRect();

    var padding = 20;
    var maxX = window.innerWidth - btnRect.width - padding;
    var maxY = window.innerHeight - btnRect.height - padding;

    var newX = Math.max(padding, Math.random() * maxX);
    var newY = Math.max(padding, Math.random() * maxY);

    noBtn.style.position = "fixed";
    noBtn.style.left = newX + "px";
    noBtn.style.top = newY + "px";

    moveCount++;

    if (moveCount > 5) {
        noBtn.innerText = "¿Segura? :c";
    }
    if (moveCount > 10) {
        noBtn.innerText = "Piénsalo bien 😌";
    }

    yesBtn.style.transform = "scale(" + (1 + moveCount * 0.05) + ")";
}

yesBtn.addEventListener("click", function () {
    window.location.href = "flower.html";
});

function createHearts() {
    var container = document.getElementById("hearts-container");
    for (var i = 0; i < 30; i++) {
        var heart = document.createElement("div");
        heart.classList.add("heart");
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = Math.random() * 3 + 2 + "s";
        heart.innerText = "❤️";
        container.appendChild(heart);
    }
}
var finalSticker = document.getElementById("finalSticker");
if (finalSticker) {
    finalSticker.addEventListener("click", function () {
        var _a;
        finalSticker.classList.add("excited");
        var message = document.createElement("div");
        message.innerText = "¡Elige que sí! 🥹";
        message.style.position = "absolute";
        message.style.bottom = "15%";
        message.style.left = "10%";
        message.style.fontFamily = "Caveat, cursive";
        message.style.fontSize = "1.5rem";
        message.style.color = "#d86f8b";
        (_a = document.getElementById("final")) === null || _a === void 0 ? void 0 : _a.appendChild(message);
    });
}

