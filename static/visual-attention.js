const visualGrid = document.getElementById("visualGrid");
const visualLevel = document.getElementById("visualLevel");
const visualScore = document.getElementById("visualScore");
const visualStatus = document.getElementById("visualStatus");
const visualStart = document.getElementById("visualStart");
const visualFeedback = document.getElementById("visualFeedback");

let level = 1;
let score = 0;
let differentIndex = 0;
let gameActive = false;

function startGame() {
    level = 1;
    score = 0;
    gameActive = true;

    visualStart.textContent = "RESTART";
    visualFeedback.textContent = "";

    updateInfo();
    createRound();
}

function updateInfo() {
    visualLevel.textContent = level;
    visualScore.textContent = score;
}

function createRound() {
    visualGrid.innerHTML = "";

    const gridSize = Math.min(3 + Math.floor((level - 1) / 2), 7);
    const totalSymbols = gridSize * gridSize;

    differentIndex = Math.floor(Math.random() * totalSymbols);

    const normalSymbol = "●";
    const differentSymbol = "◐";

    visualStatus.textContent = "Find the different symbol!";

    for (let i = 0; i < totalSymbols; i++) {
        const symbol = document.createElement("button");

        symbol.className = i === differentIndex
         ? "visual-symbol different-symbol"
        : "visual-symbol";
        symbol.textContent = i === differentIndex
        ? differentSymbol
        : normalSymbol;
        symbol.addEventListener("click", () => checkAnswer(i));

        visualGrid.appendChild(symbol);
    }

    visualGrid.style.gridTemplateColumns =
        `repeat(${gridSize}, 1fr)`;
}

function checkAnswer(index) {
    if (!gameActive) return;

    if (index === differentIndex) {
        score++;
        level++;

        visualFeedback.textContent = "Correct! Well done.";
        visualFeedback.style.color = "#B7F36B";

        updateInfo();

        setTimeout(() => {
            if (gameActive) createRound();
        }, 600);

    } else {
        gameActive = false;

        visualStatus.textContent = "Challenge completed!";
        visualFeedback.textContent =
            `Game over! Your final score: ${score}`;

        visualFeedback.style.color = "#ff7777";
        visualStart.textContent = "TRY AGAIN";
    }
}

visualStart.addEventListener("click", startGame);
