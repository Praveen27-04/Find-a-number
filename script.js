
// NUMBER QUEST - GAME LOGIC

let secretNumber;
let attempts = 0;
let gameOver = false;
let guessHistory = [];

// HTML Elements
const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");
const restartBtn = document.getElementById("restartBtn");

const message = document.getElementById("message");
const attemptsDisplay = document.getElementById("attempts");
const bestScoreDisplay = document.getElementById("bestScore");

const history = document.getElementById("history");
const historyCount = document.getElementById("historyCount");

// Load saved best score
let bestScore = localStorage.getItem("numberQuestBest");

bestScoreDisplay.textContent = bestScore || "--";


// START NEW GAME
function startGame() {

    secretNumber = Math.floor(Math.random() * 100) + 1;

    attempts = 0;
    gameOver = false;
    guessHistory = [];

    attemptsDisplay.textContent = "0";

    message.textContent = "✨ Ready to test your luck?";
    message.className = "message";

    guessInput.value = "";
    guessInput.disabled = false;

    guessBtn.disabled = false;

    history.innerHTML =
        '<span class="empty-history">Your guesses will appear here</span>';

    historyCount.textContent = "0 guesses";

    guessInput.focus();
}


// CHECK GUESS
function checkGuess() {

    if (gameOver) return;

    const value = guessInput.value.trim();
    const guess = Number(value);

    // Validate input
    if (
        value === "" ||
        !Number.isInteger(guess) ||
        guess < 1 ||
        guess > 100
    ) {
        message.textContent = "⚠️ Enter a valid number from 1 to 100!";
        message.className = "message wrong";
        return;
    }

    // Increase attempts
    attempts++;

    attemptsDisplay.textContent = attempts;

    // Save guess
    guessHistory.push(guess);

    updateHistory();

    // Correct answer
    if (guess === secretNumber) {

        gameOver = true;

        message.textContent =
            `🎉 Amazing! You found ${secretNumber} in ${attempts} attempts!`;

        message.className = "message correct";

        // Check best score
        if (
            bestScore === null ||
            attempts < Number(bestScore)
        ) {

            bestScore = attempts;

            localStorage.setItem(
                "numberQuestBest",
                bestScore
            );

            bestScoreDisplay.textContent = bestScore;

            message.textContent += " 🏆 NEW RECORD!";
        }

        // Disable game input
        guessInput.disabled = true;
        guessBtn.disabled = true;

        // Highlight correct guess
        const lastGuess = history.lastElementChild;

        if (lastGuess) {
            lastGuess.classList.add("correct-guess");
        }

    }

    // Guess is too low
    else if (guess < secretNumber) {

        message.textContent = "📈 TOO LOW! Try a higher number.";

        message.className = "message wrong";

    }

    // Guess is too high
    else {

        message.textContent = "📉 TOO HIGH! Try a lower number.";

        message.className = "message wrong";
    }

    // Clear input
    guessInput.value = "";

    if (!gameOver) {
        guessInput.focus();
    }
}


// UPDATE GUESS HISTORY
function updateHistory() {

    history.innerHTML = "";

    guessHistory.forEach(function(number) {

        const item = document.createElement("span");

        item.className = "history-item";

        item.textContent = number;

        history.appendChild(item);

    });

    historyCount.textContent =
        guessHistory.length +
        (guessHistory.length === 1 ? " guess" : " guesses");
}


// BUTTON EVENTS
guessBtn.addEventListener("click", checkGuess);

restartBtn.addEventListener("click", startGame);


// ENTER KEY SUPPORT
guessInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        checkGuess();
    }

});


// START GAME
startGame();
