
const birthdayInput = document.getElementById("birthday");
const unlockButton = document.getElementById("unlock-btn");
const errorMessage = document.getElementById("error-message");

const welcomePage = document.querySelector(".welcome-page");
const mainWorld = document.getElementById("main-world");

unlockButton.addEventListener("click", unlockWebsite);

function unlockWebsite() {

    const enteredBirthday = birthdayInput.value;

    errorMessage.textContent = "";

    if (!enteredBirthday) {
        errorMessage.textContent =
            "Don't forget your birthday, my girl! 🥺💗";
        return;
    }

    if (enteredBirthday === "2006-08-30") {

        unlockButton.textContent = "Welcome, Salam! 🕊️";
        unlockButton.disabled = true;

        errorMessage.textContent = "You found your little world! 💗";

        setTimeout(() => {

            welcomePage.style.display = "none";

            mainWorld.hidden = false;

           document.body.classList.add("world-unlocked");
document.documentElement.classList.add("world-unlocked");

            window.scrollTo(0, 0);

        }, 1200);

    } else {

        errorMessage.textContent =
            "Oops! That's not my special girl's birthday 🥺💗";

        birthdayInput.value = "";

    }
}
