const HISTORY_API_URL = "https://numguessinggame.onrender.com/api";
const historyToken = localStorage.getItem("token");

if (!historyToken) {
    window.location.href = "login.html";
} else {
    loadHistoryPage();
}

async function loadHistoryPage() {
    const headers = { Authorization: `Bearer ${historyToken}` };
    const historyList = document.querySelector("#historyList");
    const historyMessage = document.querySelector("#historyMessage");

    try {
        const [summaryResponse, historyResponse] = await Promise.all([
            axios.get(`${HISTORY_API_URL}/score/summary`, { headers }),
            axios.get(`${HISTORY_API_URL}/score/history`, { headers })
        ]);

        const summary = summaryResponse.data.summary;
        document.querySelector("#totalGames").textContent = summary.totalGames;
        document.querySelector("#wins").textContent = summary.wins;
        document.querySelector("#bestScore").textContent = summary.bestScore;

        const history = historyResponse.data.history;
        historyList.replaceChildren();

        if (!history.length) {
            historyMessage.textContent = "You haven't played any games yet.";
            return;
        }

        historyMessage.textContent = "";

        history.forEach((game) => {
            const item = document.createElement("div");
            item.className = "history-item";

            const title = document.createElement("strong");
            title.textContent = game.result === "won" ? "🏆 WON" : "✖ LOST";

            const details = document.createElement("p");
            details.textContent = `Attempts: ${game.attempts} | Score: ${game.score}`;

            const date = document.createElement("small");
            date.textContent = new Date(game.createdAt).toLocaleString();

            item.append(title, details, date);
            historyList.appendChild(item);
        });
    } catch (error) {
        if (error.response?.status === 401) {
            localStorage.removeItem("token");
            window.location.href = "login.html";
            return;
        }
        historyMessage.textContent = "Unable to load your game history. Please try again.";
    }
}
