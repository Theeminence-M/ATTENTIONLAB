
// ================================
// ATTENTION LAB — SCRIPT
// ================================


// ================================
// SCREEN TIME QUESTIONNAIRE
// ================================

const screenTimeForm = document.getElementById("screenTimeForm");

if (screenTimeForm) {
    screenTimeForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const formData = new FormData(screenTimeForm);

        const answers = {
            dailyUsage: formData.get("dailyUsage"),
            mainActivity: formData.get("mainActivity"),
            nightUsage: formData.get("nightUsage")
        };

        const result = document.getElementById("screenTimeResult");
        const continueReading = document.getElementById("continueReading");

        try {
            const response = await fetch("/submit-screen-time", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(answers)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Could not submit your answers.");
            }

            result.hidden = false;
            result.textContent = data.message;

            // SHOW READING TEST BUTTON
            if (continueReading) {
                continueReading.hidden = false;
            }

        } catch (error) {
            result.hidden = false;
            result.textContent =
                error.message || "Something went wrong. Please try again.";
        }
    });
}


// ================================
// READING COMPREHENSION TEST
// ================================

const readingForm = document.getElementById("readingForm");

if (readingForm) {

    loadReadingTest();

    // LOAD READING TEST
    async function loadReadingTest() {
        const loading = document.getElementById("loadingMessage");
        const readingArea = document.getElementById("readingArea");

        try {
            const response = await fetch("/api/reading-test");

            if (!response.ok) {
                throw new Error("Could not load the reading test.");
            }

            const data = await response.json();

            document.getElementById("passageTitle").textContent = data.title;
            document.getElementById("passageText").textContent = data.passage;

            const questionsArea = document.getElementById("questionsArea");
            questionsArea.innerHTML = "";

            data.questions.forEach((question, index) => {
                const questionCard = document.createElement("div");
                questionCard.className = "reading-question";

                const heading = document.createElement("h3");
                heading.textContent = `${index + 1}. ${question.question}`;

                questionCard.appendChild(heading);

                question.options.forEach((option, optionIndex) => {
                    const label = document.createElement("label");

                    const radio = document.createElement("input");
                    radio.type = "radio";
                    radio.name = `question${index}`;
                    radio.value = optionIndex;
                    radio.required = true;

                    label.appendChild(radio);
                    label.appendChild(document.createTextNode(option));

                    questionCard.appendChild(label);
                });

                questionsArea.appendChild(questionCard);
            });

            loading.hidden = true;
            readingArea.hidden = false;

        } catch (error) {
            loading.textContent =
                "Unable to load the reading test. Please refresh the page.";

            console.error(error);
        }
    }


    // SUBMIT READING ANSWERS
    readingForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const questions = document.querySelectorAll(".reading-question");
        const answers = [];

        for (let i = 0; i < questions.length; i++) {
            const selected = questions[i].querySelector("input:checked");

            if (!selected) {
                alert("Please answer every question.");
                return;
            }

            answers.push(Number(selected.value));
        }

        const result = document.getElementById("readingResult");

        try {
            const response = await fetch("/api/submit-reading", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ answers: answers })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Could not submit your answers.");
            }

            result.hidden = false;
            result.textContent =
                `You scored ${data.score}/${data.total}. ${data.message}`;

            readingForm.hidden = true;

        } catch (error) {
            result.hidden = false;
            result.textContent =
                error.message || "Something went wrong. Please try again.";

            console.error(error);
        }
    });
}
