
let secretNumber;
let attempts = 0;
let gameOver = false;

const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");
const restartBtn = document.getElementById("restartBtn");
const message = document.getElementById("message");
const attemptsDisplay = document.getElementById("attempts");
const bestScoreDisplay = document.getElementById("bestScore");

// Load saved high score
let bestScore = localStorage.getItem("bestScore");

bestScoreDisplay.textContent = bestScore || "--";

// Generate random number
function startGame() {
    secretNumber = Math.floor(Math.random() * 100) + 1;

    attempts = 0;
    gameOver = false;

    attemptsDisplay.textContent = 0;
    guessInput.value = "";

    message.textContent = "Let's start the challenge!";
    message.className = "";

    guessBtn.disabled = false;
    guessBtn.style.opacity = "1";

    guessInput.disabled = false;
    guessInput.focus();
}

// Check user guess
function checkGuess() {

    if (gameOver) return;

    const guess = Number(guessInput.value);

    if (
        guessInput.value.trim() === "" ||
        !Number.isInteger(guess) ||
        guess < 1 ||
        guess > 100
    ) {
        message.textContent = "⚠️ Enter a number from 1 to 100!";
        message.className = "wrong";
        return;
    }

    attempts++;

    attemptsDisplay.textContent = attempts;

    if (guess === secretNumber) {

        message.textContent =
            `🎉 Correct! You found it in ${attempts} attempts!`;

        message.className = "correct";

        gameOver = true;

        if (bestScore === null || attempts < Number(bestScore)) {
            bestScore = attempts;

            localStorage.setItem("bestScore", bestScore);

            bestScoreDisplay.textContent = bestScore;

            message.textContent += " 🏆 New Record!";
        }

        guessBtn.disabled = true;
        guessBtn.style.opacity = "0.5";
        guessInput.disabled = true;

    } else if (guess < secretNumber) {

        message.textContent = "📈 Too Low! Try a Higher Number!";
        message.className = "wrong";

    } else {

        message.textContent = "📉 Too High! Try a Lower Number!";
        message.className = "wrong";
    }

    guessInput.value = "";

    if (!gameOver) {
        guessInput.focus();
    }
}

// Button events
guessBtn.addEventListener("click", checkGuess);

restartBtn.addEventListener("click", startGame);

// Enter key support
guessInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        checkGuess();
    }
});

// Start first game
startGame();
