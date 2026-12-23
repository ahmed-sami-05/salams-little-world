
/* =====================================
   SALAM'S DREAMY BACKGROUND ANIMATION
===================================== */

const fallingContainer = document.getElementById("falling-elements");

const fallingEmojis = [
    "🌸",
    "🌷",
    "🌹",
    "💗",
    "🎀",
    "🌺"
];

const sparkleEmojis = [
    "✨",
    "💫",
    "💕"
];

// Create falling flowers
function createFallingPetal() {

    if (document.hidden) return;

    const petal = document.createElement("span");

    petal.className = "falling-petal";

    petal.textContent =
        fallingEmojis[
            Math.floor(Math.random() * fallingEmojis.length)
        ];

    const size = 14 + Math.random() * 12;
    const duration = 9 + Math.random() * 8;

    petal.style.left = Math.random() * 100 + "vw";
    petal.style.fontSize = size + "px";
    petal.style.animationDuration = duration + "s";

    fallingContainer.appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, duration * 1000);
}

// Create floating sparkles
function createAmbientSparkle() {

    if (document.hidden) return;

    const sparkle = document.createElement("span");

    sparkle.className = "ambient-sparkle";

    sparkle.textContent =
        sparkleEmojis[
            Math.floor(Math.random() * sparkleEmojis.length)
        ];

    sparkle.style.left = Math.random() * 95 + "vw";
    sparkle.style.top = Math.random() * 90 + "vh";

    fallingContainer.appendChild(sparkle);

    setTimeout(() => {
        sparkle.remove();
    }, 4000);
}

// Start gentle background animation
setInterval(createFallingPetal, 1400);

setInterval(createAmbientSparkle, 2600);

// Initial decorations
for (let i = 0; i < 4; i++) {
    setTimeout(createFallingPetal, i * 500);
}
