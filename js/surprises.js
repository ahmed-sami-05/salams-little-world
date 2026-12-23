
/* =================================
   SALAM'S SECRET GARDEN INTERACTIONS
================================= */

// SECRET LETTER

const envelopeButton = document.getElementById("envelope-button");
const loveLetter = document.getElementById("love-letter");
const envelopeIcon = document.getElementById("envelope-icon");

envelopeButton.addEventListener("click", () => {

    const isHidden = loveLetter.hidden;

    loveLetter.hidden = !isHidden;

    envelopeIcon.textContent = isHidden ? "💖" : "💌";

    envelopeButton.querySelector("span:last-child").textContent =
        isHidden ? "Close your letter 💗" : "Open your letter, Salam";

    if (isHidden) {
        loveLetter.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }

});


// LITTLE GIFTS

const gifts = [
    {
        emoji: "💐",
        title: "A Bouquet Just for You!",
        message: "Imagine receiving the biggest bouquet of your favorite flowers. Every flower is a little reminder of how special you are, Salam! 🌹"
    },
    {
        emoji: "🧸",
        title: "A Million Hugs!",
        message: "This little teddy carries a million virtual hugs for you. Whenever you need a smile, remember that you deserve all the love and kindness. 💗"
    },
    {
        emoji: "💝",
        title: "Your Special Wish!",
        message: "I wish you a lifetime full of beautiful surprises, happy moments, wonderful dreams and everything your heart wishes for. 🕊️"
    }
];

const giftCards = document.querySelectorAll(".gift-card");
const giftResult = document.getElementById("gift-result");

const giftEmoji = document.getElementById("gift-emoji");
const giftTitle = document.getElementById("gift-title");
const giftMessage = document.getElementById("gift-message");
const giftBouquetWrapper = document.getElementById(
    "gift-bouquet-wrapper"
);

const giftLetterWrapper = document.getElementById("gift-letter-wrapper");
const giftHugsWrapper = document.getElementById("gift-hugs-wrapper");


giftCards.forEach(card => {

    card.addEventListener("click", () => {

        const index = Number(card.dataset.gift);
        const selectedGift = gifts[index];

        // Hide all gift images first
        giftEmoji.hidden = true;

        giftBouquetWrapper.hidden = true;
        giftLetterWrapper.hidden = true;
        giftHugsWrapper.hidden = true;

        // Show the selected gift image
        if (index === 0) {

            giftBouquetWrapper.hidden = false;

        } else if (index === 1) {

            giftLetterWrapper.hidden = false;

        } else if (index === 2) {

            giftHugsWrapper.hidden = false;

        }

        // Update gift title and message
        giftTitle.textContent = selectedGift.title;
        giftMessage.textContent = selectedGift.message;

        // Show the result
        giftResult.hidden = false;

        // Scroll to the gift result
        giftResult.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });

        // Celebration
        createFlowerExplosion();

    });

});


/* =================================
   SALAM - DO YOU LOVE ME GAME
================================= */

const yesButton = document.getElementById("yes-button");
const noButton = document.getElementById("no-button");

const answerArea = document.getElementById("answer-area");
const loveAnswerResult = document.getElementById("love-answer-result");


let noAttempts = 0;
let noMovementInterval = null;

function moveNoButton() {

    const areaWidth = answerArea.clientWidth;
    const areaHeight = answerArea.clientHeight;

    if (!areaWidth || !areaHeight) return;

    const buttonWidth = noButton.offsetWidth;
    const buttonHeight = noButton.offsetHeight;

    const maxX = areaWidth - buttonWidth;
    const maxY = areaHeight - buttonHeight;

    const centerX = areaWidth / 2;
    const centerY = areaHeight / 2;

    let newX;
    let newY;
    let attempts = 0;

    // Choose a random position away from YES
    do {
        newX = Math.random() * maxX;
        newY = Math.random() * maxY;
        attempts++;

    } while (
        Math.hypot(
            newX + buttonWidth / 2 - centerX,
            newY + buttonHeight / 2 - centerY
        ) < 95 && attempts < 100
    );

    noButton.style.left = newX + "px";
    noButton.style.top = newY + "px";

    noButton.classList.remove("running");

    void noButton.offsetWidth;

    noButton.classList.add("running");

    noAttempts++;

    const messages = [
        "Hehe! Catch me! 🙈",
        "Nope! Try again! 💗",
        "You can't catch me! 🧸",
        "Too slow, Salam! 🎀",
        "Just press YES! 🌸"
    ];

    document.querySelector(".answer-hint").textContent =
        messages[noAttempts % messages.length];
}

// Start moving automatically when the section becomes visible
const loveSection = document.getElementById("love-question");

const loveObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting && !noMovementInterval) {

            // Start with a different position
            moveNoButton();

            noMovementInterval = setInterval(() => {
                moveNoButton();
            }, 900);

        }

    });

}, {
    threshold: 0.25
});

loveObserver.observe(loveSection);

// Move immediately if she tries to catch it
noButton.addEventListener("pointerenter", moveNoButton);

noButton.addEventListener("pointerdown", event => {
    event.preventDefault();
    moveNoButton();
});

noButton.addEventListener("click", event => {
    event.preventDefault();
    moveNoButton();
});


// YES - The happy ending!

yesButton.addEventListener("click", () => {

    // Stop the NO button
    clearInterval(noMovementInterval);
    noMovementInterval = null;

    // Hide the buttons
    answerArea.hidden = true;
    document.querySelector(".answer-hint").hidden = true;

    // Show the happy message
    loveAnswerResult.hidden = false;

    // Flower explosion!
    createFlowerExplosion();

    // Extra celebration
    setTimeout(createFlowerExplosion, 500);
    setTimeout(createFlowerExplosion, 1000);
    setTimeout(createFlowerExplosion, 1600);

    loveAnswerResult.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});

