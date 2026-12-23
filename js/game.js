
const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

const levelTitle = document.getElementById("level-title");
const levelCounter = document.getElementById("level-counter");
const progressFill = document.getElementById("level-progress-fill");
const instruction = document.getElementById("game-instruction");
const statusText = document.getElementById("game-status");
const scoreText = document.getElementById("game-score");
const completeBox = document.getElementById("game-complete");

const levels = [
    {
        title: "Level 1: Basketball 🏀",
        emoji: "🏀",
        background: "#F8E3DA",
        accent: "#D98962",
        instruction: "Pull the ball backwards, aim at the basket and release! 🏀"
    },
    {
        title: "Level 2: Cherry 🍒",
        emoji: "🍒",
        background: "#F7DCE5",
        accent: "#BD4569",
        instruction: "Cherry time! Aim carefully and score! 🍒"
    },
    {
        title: "Level 3: Orange 🍊",
        emoji: "🍊",
        background: "#FBE7C8",
        accent: "#E59A42",
        instruction: "The final challenge! Show us your skills! 🍊"
    }
];

let currentLevel = 0;
let score = 0;
let ball = {};
let aiming = false;
let aimPoint = null;
let launched = false;
let gameFinished = false;
let transitionTimer = null;

const hoop = {
    x: 725,
    y: 220
};

function resetBall() {
    ball = {
        x: 150,
        y: 390,
        vx: 0,
        vy: 0,
        radius: 27
    };

    aiming = false;
    aimPoint = null;
    launched = false;
}

function updateInterface() {
    const level = levels[currentLevel];

    levelTitle.textContent = level.title;
    levelCounter.textContent = `${currentLevel + 1} / 3`;
    progressFill.style.width =
        `${((currentLevel + 1) / 3) * 100}%`;

    instruction.textContent = level.instruction;
    scoreText.textContent = `${score} / 3`;
    canvas.style.cursor = "crosshair";

    completeBox.hidden = true;

    statusText.textContent =
        currentLevel === 0
            ? "Ready, Salam? Let's make a basket! 💗"
            : "New level unlocked! You can do it! 💕";

    resetBall();
}

function drawGame() {

    const level = levels[currentLevel];

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Background
    ctx.fillStyle = level.background;
    ctx.fillRect(0, 0, 900, 480);

    // Decorative circles
    ctx.globalAlpha = 0.15;
    ctx.fillStyle = level.accent;

    for (let i = 0; i < 12; i++) {
        const x = (i * 137 + 50) % 900;
        const y = (i * 79 + 35) % 400;

        ctx.beginPath();
        ctx.arc(x, y, 15 + (i % 3) * 7, 0, Math.PI * 2);
        ctx.fill();
    }

    ctx.globalAlpha = 1;

    // Ground
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 425, 900, 55);

    ctx.fillStyle = level.accent;
    ctx.fillRect(0, 425, 900, 5);

    // Basketball hoop pole
    ctx.fillStyle = "#8C6576";
    ctx.fillRect(775, 130, 13, 295);

    // Backboard
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(760, 115, 75, 105);

    ctx.strokeStyle = level.accent;
    ctx.lineWidth = 5;
    ctx.strokeRect(760, 115, 75, 105);

    // Target
    ctx.strokeStyle = level.accent;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.ellipse(725, 225, 46, 11, 0, 0, Math.PI);
    ctx.stroke();

    // Net
    ctx.strokeStyle = "#9B7182";
    ctx.lineWidth = 2;

    ctx.beginPath();
    ctx.moveTo(680, 227);
    ctx.lineTo(690, 275);
    ctx.lineTo(760, 275);
    ctx.lineTo(770, 227);
    ctx.stroke();

    for (let x = 692; x <= 758; x += 17) {
        ctx.beginPath();
        ctx.moveTo(x, 228);
        ctx.lineTo(710 + (x - 692), 275);
        ctx.stroke();
    }

    // Aiming guide
    if (aiming && aimPoint) {

        const dx = ball.x - aimPoint.x;
        const dy = ball.y - aimPoint.y;

        ctx.strokeStyle = level.accent;
        ctx.lineWidth = 4;
        ctx.setLineDash([8, 7]);

        ctx.beginPath();
        ctx.moveTo(ball.x, ball.y);
        ctx.lineTo(
            ball.x + dx * 2.5,
            ball.y + dy * 2.5
        );
        ctx.stroke();

        ctx.setLineDash([]);
    }

    // Ball / Fruit
    ctx.font = "55px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.fillText(level.emoji, ball.x, ball.y);

    // Small instruction
    ctx.fillStyle = "#805064";
    ctx.font = "bold 17px Arial";
    ctx.textAlign = "left";
    ctx.fillText("SALAM'S ARCADE 💗", 25, 35);
}

function getPointerPosition(event) {

    const rect = canvas.getBoundingClientRect();

    return {
        x: (event.clientX - rect.left) * (900 / rect.width),
        y: (event.clientY - rect.top) * (480 / rect.height)
    };
}

canvas.addEventListener("pointerdown", (event) => {

    if (launched || gameFinished) return;

    const point = getPointerPosition(event);

    const distance = Math.hypot(
        point.x - ball.x,
        point.y - ball.y
    );

    if (distance < 75) {

        aiming = true;
        aimPoint = point;

        canvas.setPointerCapture(event.pointerId);
    }
});

canvas.addEventListener("pointermove", (event) => {

    if (!aiming) return;

    aimPoint = getPointerPosition(event);
});

canvas.addEventListener("pointerup", (event) => {

    if (!aiming) return;

    aimPoint = getPointerPosition(event);

    const pullX = ball.x - aimPoint.x;
    const pullY = ball.y - aimPoint.y;

    const power = Math.hypot(pullX, pullY);

    if (power < 15) {
        aiming = false;
        aimPoint = null;
        return;
    }

    const multiplier = 0.12;

    ball.vx = Math.max(-20, Math.min(20, pullX * multiplier));
    ball.vy = Math.max(-20, Math.min(20, pullY * multiplier));

    launched = true;
    aiming = false;
    aimPoint = null;

    statusText.textContent = "Flying towards the basket! 💗";
});

function updatePhysics() {

    if (!launched || gameFinished) return;

    const previousX = ball.x;

    ball.x += ball.vx;
    ball.y += ball.vy;

    ball.vy += 0.22;

    ball.vx *= 0.995;

    // Detect successful basket
    if (
        previousX < hoop.x &&
        ball.x >= hoop.x &&
        ball.y >= 190 &&
        ball.y <= 255
    ) {
        handleGoal();
        return;
    }

    // Missed shot
    if (
        ball.x > 920 ||
        ball.x < -50 ||
        ball.y > 520 ||
        ball.y < -100
    ) {

        launched = false;

        statusText.textContent =
            "Almost, Salam! Try another shot! 💗";

        setTimeout(() => {
            if (!gameFinished && !launched) resetBall();
        }, 700);
    }
}

function handleGoal() {

    launched = false;
    score++;

    scoreText.textContent = `${score} / 3`;

    statusText.textContent =
        "PERFECT SHOT!! Amazing, Salam! 🌸🎁";

    createGameCelebration();

    if (currentLevel === 2) {

        gameFinished = true;

        setTimeout(() => {
            completeBox.hidden = false;
            statusText.textContent =
                "YOU COMPLETED ALL THREE LEVELS! 🏆";
        }, 1500);

        return;
    }

    transitionTimer = setTimeout(() => {

        currentLevel++;
        updateInterface();

    }, 2200);
}

function createGameCelebration() {

    const emojis = [
        "🌸", "💗", "🎁", "🌷",
        "✨", "🧸", "💕", "💐"
    ];

    for (let i = 0; i < 22; i++) {

        const item = document.createElement("span");

        item.className = "flying-flower";

        item.textContent =
            emojis[Math.floor(Math.random() * emojis.length)];

        item.style.left = Math.random() * 100 + "vw";
        item.style.top = Math.random() * 75 + 10 + "vh";

        item.style.setProperty(
            "--fly-x",
            (Math.random() * 300 - 150) + "px"
        );

        item.style.setProperty(
            "--fly-y",
            (-100 - Math.random() * 300) + "px"
        );

        document.body.appendChild(item);

        setTimeout(() => item.remove(), 2600);
    }
}

function gameLoop() {

    updatePhysics(); 
    drawGame();

    requestAnimationFrame(gameLoop);
}

updateInterface();
gameLoop();
