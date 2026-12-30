from flask import Flask, render_template, jsonify, request
from random import choice

app = Flask(__name__)
@app.route("/test")
def test():
    return "FLASK IS WORKING!"
# =========================
# READING COMPREHENSION
# QUESTION BANK
# =========================

READING_TESTS = [
    {
        "id": 1,
        "title": "The Science of Attention",
        "passage": """
Attention is an important part of how people understand
the world around them. Every day, the human brain receives
information from many sources, including sounds, images,
conversations, and digital devices.

However, the brain cannot focus equally on everything
at once. People often need to select which information
deserves their attention.

Notifications and frequent interruptions can make it
harder to maintain focus on a single task. Taking short
breaks and reducing unnecessary distractions may help
people return to their activities with greater clarity.

Understanding attention can help people make more
thoughtful decisions about how they use their time.
""",
        "questions": [
            {
                "question": "What is the main idea of the passage?",
                "options": [
                    "The brain receives no information while sleeping.",
                    "Attention helps people select and process information.",
                    "Digital devices are always harmful.",
                    "People can focus on everything equally."
                ],
                "answer": 1
            },
            {
                "question": "Why can notifications interrupt concentration?",
                "options": [
                    "They introduce distractions.",
                    "They improve memory automatically.",
                    "They stop the brain from receiving information.",
                    "They make tasks disappear."
                ],
                "answer": 0
            },
            {
                "question": "What does the passage suggest may help people focus?",
                "options": [
                    "Doing many tasks simultaneously.",
                    "Ignoring every activity.",
                    "Reducing unnecessary distractions.",
                    "Avoiding all technology forever."
                ],
                "answer": 2
            },
            {
                "question": "According to the passage, what does the brain need to do?",
                "options": [
                    "Select information that deserves attention.",
                    "Remember every notification.",
                    "Process only visual information.",
                    "Avoid all conversations."
                ],
                "answer": 0
            },
            {
                "question": "Which statement best matches the passage?",
                "options": [
                    "Attention is unlimited.",
                    "Short breaks may help people return to tasks.",
                    "Every notification improves concentration.",
                    "People should never use digital devices."
                ],
                "answer": 1
            }
        ]
    }
]


# =========================
# HOME PAGE
# =========================

@app.route("/")
def home():
    return render_template("index.html")


# =========================
# SCREEN TIME PAGE
# =========================

@app.route("/screen-time")
def screen_time():
    return render_template("screen-time.html")


# =========================
# READING TEST PAGE
# =========================

@app.route("/reading-test")
def reading_test():
    return render_template("reading-test.html")


# =========================
# GET READING TEST
# =========================

@app.route("/api/reading-test")
def get_reading_test():
    test = choice(READING_TESTS)

    # Do not send correct answers to the browser
    public_questions = []

    for question in test["questions"]:
        public_questions.append({
            "question": question["question"],
            "options": question["options"]
        })

    return jsonify({
        "title": test["title"],
        "passage": test["passage"],
        "questions": public_questions
    })


# =========================
# RECEIVE SCREEN TIME ANSWERS
# =========================

@app.route("/submit-screen-time", methods=["POST"])
def submit_screen_time():
    data = request.get_json(silent=True)

    if not data:
        return jsonify({
            "error": "No answers received."
        }), 400

    daily_usage = data.get("dailyUsage")
    main_activity = data.get("mainActivity")
    night_usage = data.get("nightUsage")

    # Check that all questions have been answered
    if not daily_usage or not main_activity or not night_usage:
        return jsonify({
            "error": "Please answer all three questions."
        }), 400

    # Print answers in the VS Code terminal
    print("\n--- NEW SCREEN TIME RESPONSE ---")
    print("Daily usage:", daily_usage)
    print("Main activity:", main_activity)
    print("Phone before sleeping:", night_usage)
    print("--------------------------------\n")

    return jsonify({
        "success": True,
        "message": "Your answers were received successfully!"
    })


# =========================
# SUBMIT READING ANSWERS
# =========================

@app.route("/api/submit-reading", methods=["POST"])
def submit_reading():
    data = request.get_json(silent=True)

    if not data or not isinstance(data.get("answers"), list):
        return jsonify({
            "error": "Invalid answers."
        }), 400

    answers = data["answers"]

    # Check that exactly five valid answers were submitted
    if len(answers) != 5 or any(
        type(answer) is not int or answer not in range(4)
        for answer in answers
    ):
        return jsonify({
            "error": "Please submit five valid answers."
        }), 400

    test = READING_TESTS[0]

    score = sum(
        answer == question["answer"]
        for answer, question in zip(answers, test["questions"])
    )

    return jsonify({
        "score": score,
        "total": 5,
        "message": "Well done! Your reading test is complete."
    })


# =========================
# AI READING GENERATION
# TEMPORARY PLACEHOLDER
# =========================

@app.route("/generate-reading", methods=["POST"])
def generate_reading():
    return jsonify({
        "error": "Reading generation is not set up yet."
    }), 503
@app.route("/memory-test")
def memory_test():
    return render_template("memory-test.html")
@app.route("/visual-attention")
def visual_attention():
    return render_template("visual-attention.html")
# =========================
# RUN WEBSITE
# =========================
if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5001, debug=True, use_reloader=False)