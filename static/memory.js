// =========================
// MEMORY TEST
// =========================

const memoryStart = document.getElementById("memoryStart");

if (memoryStart) {
    const sequenceDisplay = document.getElementById("memorySequence");
    const statusDisplay = document.getElementById("memoryStatus");
    const answerArea = document.getElementById("memoryAnswerArea");
    const answerInput = document.getElementById("memoryAnswer");
    const submitButton = document.getElementById("memorySubmit");
    const feedback = document.getElementById("memoryFeedback");
    const scoreDisplay = document.getElementById("memoryScore");
    const levelDisplay = document.getElementById("memoryLevel");

    let sequence = "";
    let score = 0;
    let level = 7;
    let active = false;
    let timer = null;

    function startGame() {
        score = 0;
        level = 3;
        scoreDisplay.textContent = "SCORE: 0";
        startRound();
    }

    function startRound() {
        sequence = "";

        for (let i = 0; i < level; i++) {
            sequence += Math.floor(Math.random() * 10);
        }

        active = true;

        levelDisplay.textContent = "LEVEL " + (level - 2);
        statusDisplay.textContent = "MEMORIZE THE SEQUENCE";
        sequenceDisplay.textContent = sequence;

        answerArea.hidden = true;
        memoryStart.hidden = true;
        answerInput.value = "";
        feedback.textContent = "";

        timer = setTimeout(() => {
            sequenceDisplay.textContent = "???";
            statusDisplay.textContent = "ENTER THE NUMBERS YOU REMEMBER";
            answerArea.hidden = false;
            answerInput.focus();
        }, 3000);
    }

    function submitAnswer() {
        if (!active || answerArea.hidden) return;

        active = false;

        const userAnswer = answerInput.value.trim();

        clearTimeout(timer);
        answerArea.hidden = true;
        sequenceDisplay.textContent = sequence;

        if (userAnswer === sequence) {
            score++;
            level++;

            scoreDisplay.textContent = "SCORE: " + score;
            feedback.textContent = "CORRECT! GET READY FOR THE NEXT LEVEL.";
            statusDisplay.textContent = "WELL DONE!";
        } else {
            feedback.textContent = "INCORRECT. THE SEQUENCE WAS " + sequence;
            statusDisplay.textContent = "CHALLENGE COMPLETE";
            memoryStart.textContent = "TRY AGAIN →";
            levelDisplay.textContent = "FINAL LEVEL: " + (level - 2);
            memoryStart.hidden = false;
            memoryStart.onclick = startGame;
            return;
        }

        memoryStart.textContent = "NEXT LEVEL →";
        memoryStart.hidden = false;
        memoryStart.onclick = startRound;
    }

    memoryStart.addEventListener("click", startGame);
    submitButton.addEventListener("click", submitAnswer);

    answerInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            submitAnswer();
        }
    });
}
