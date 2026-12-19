const GAME_API_URL = "https://numguessinggame.onrender.com/api";

const authButtons = document.querySelector("#authButtons");
const userButtons = document.querySelector("#userButtons");
const welcomeUser = document.querySelector("#welcomeUser");
const logoutBtn = document.querySelector("#logoutBtn");

async function checkLogin() {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
        const response = await axios.get(`${GAME_API_URL}/user/profile`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        authButtons.style.display = "none";
        userButtons.style.display = "flex";
        welcomeUser.textContent = `Welcome, ${response.data.user.name}`;
    } catch (error) {
        localStorage.removeItem("token");
        authButtons.style.display = "flex";
        userButtons.style.display = "none";
    }
}
checkLogin();

if (logoutBtn) {
    logoutBtn.addEventListener("click", async () => {
        const token = localStorage.getItem("token");
        try {
            if (token) {
                await axios.post(`${GAME_API_URL}/auth/logout`, {}, {
                    headers: { Authorization: `Bearer ${token}` }
                });
            }
        } catch (error) {
            // Clear the local token even if the network is unavailable.
        } finally {
            localStorage.removeItem("token");
            window.location.href = "login.html";
        }
    });
}

let computerNumber = createNumber();
let attempts = 0;
const maxAttempts = 10;
let gameOver = false;
let scoreSaved = false;

const guessInput = document.querySelector("#guessInput");
const guessBtn = document.querySelector("#guessBtn");
const message = document.querySelector("#message");
const attemptsDisplay = document.querySelector("#attempts");
const remainingDisplay = document.querySelector("#remaining");
const secretNumber = document.querySelector("#secretNumber");
const restartBtn = document.querySelector("#restartBtn");

function createNumber() {
    return Math.floor(Math.random() * 100) + 1;
}

async function saveGame(result) {
    const token = localStorage.getItem("token");
    if (!token || scoreSaved) return;

    scoreSaved = true;
    try {
        await axios.post(`${GAME_API_URL}/score/save`, {
            attempts,
            result
        }, {
            headers: { Authorization: `Bearer ${token}` }
        });
        message.textContent += " Your score was saved.";
    } catch (error) {
        scoreSaved = false;
        message.textContent += " Score could not be saved; please check your connection.";
    }
}

async function checkGuess() {
    if (gameOver) return;

    const rawGuess = guessInput.value.trim();
    const guess = Number(rawGuess);

    if (!rawGuess || !Number.isInteger(guess) || guess < 1 || guess > 100) {
        message.textContent = "Please enter a whole number between 1 and 100.";
        message.style.color = "#fbbf24";
        return;
    }

    attempts += 1;
    attemptsDisplay.textContent = attempts;
    remainingDisplay.textContent = maxAttempts - attempts;

    if (guess === computerNumber) {
        gameOver = true;
        secretNumber.textContent = computerNumber;
        message.textContent = "🎉 Congratulations! You guessed it right!";
        message.style.color = "#4ade80";
        await saveGame("won");
    } else if (attempts === maxAttempts) {
        gameOver = true;
        secretNumber.textContent = computerNumber;
        message.textContent = `Game over! The correct number was ${computerNumber}.`;
        message.style.color = "#f87171";
        await saveGame("lost");
    } else if (guess < computerNumber) {
        message.textContent = "📉 Too low! Try a bigger number.";
        message.style.color = "#fbbf24";
    } else {
        message.textContent = "📈 Too high! Try a smaller number.";
        message.style.color = "#fbbf24";
    }

    guessInput.value = "";
    guessInput.focus();
}

function restartGame() {
    computerNumber = createNumber();
    attempts = 0;
    gameOver = false;
    scoreSaved = false;
    attemptsDisplay.textContent = "0";
    remainingDisplay.textContent = String(maxAttempts);
    secretNumber.textContent = "?";
    message.textContent = "Good luck! Start guessing.";
    message.style.color = "#c4b5fd";
    guessInput.value = "";
    guessInput.focus();
}

guessBtn.addEventListener("click", checkGuess);
guessInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") checkGuess();
});
restartBtn.addEventListener("click", restartGame);
