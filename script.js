const quizData = [
    {
        question: "Which of the following are Indian states?",
        options: ["Tamil Nadu", "Kerala", "Nepal", "Karnataka"],
        answer: ["Tamil Nadu", "Kerala", "Karnataka"]
    },
    {
        question: "Which are prime numbers?",
        options: ["2", "4", "5", "9"],
        answer: ["2", "5"]
    },
    {
        question: "Which of these are programming languages?",
        options: ["Python", "HTML", "Java", "CSS"],
        answer: ["Python", "Java"]
    },
    {
        question: "Which are continents?",
        options: ["Asia", "Europe", "Africa", "Greenland"],
        answer: ["Asia", "Europe", "Africa"]
    },
    {
        question: "Which animals are mammals?",
        options: ["Whale", "Shark", "Tiger", "Crocodile"],
        answer: ["Whale", "Tiger"]
    }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");

function loadQuestion() {
    const currentQuiz = quizData[currentQuestion];
    questionEl.innerText = currentQuiz.question;
    optionsEl.innerHTML = "";

    currentQuiz.options.forEach(option => {
        const div = document.createElement("div");
        div.classList.add("option-item");

        div.innerHTML = `
            <label>
                <input type="checkbox" value="${option}">
                ${option}
            </label>
        `;

        optionsEl.appendChild(div);
    });
}

function checkAnswer() {
    const selectedOptions = document.querySelectorAll("input[type='checkbox']:checked");
    const selectedValues = Array.from(selectedOptions).map(opt => opt.value);

    const correctAnswers = quizData[currentQuestion].answer;

    if (
        selectedValues.length === correctAnswers.length &&
        selectedValues.every(val => correctAnswers.includes(val))
    ) {
        score++;
    }
}

nextBtn.addEventListener("click", () => {
    checkAnswer();
    currentQuestion++;

    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        document.querySelector(".quiz-container").innerHTML = `
            <h2>Quiz Completed </h2>
            <div class="result-circle">
                Score<br>
                ${score} / ${quizData.length}
            </div>
        `;
    }
});

loadQuestion();