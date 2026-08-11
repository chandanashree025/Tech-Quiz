const questions = [
    ["What does HTML stand for?", ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlink Text Language"], 0],
    ["What does CSS stand for?", ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style System", "Color Style Sheets"], 1],
    ["Which language makes websites interactive?", ["HTML", "CSS", "JavaScript", "SQL"], 2],
    ["Which language is used for databases?", ["HTML", "CSS", "SQL", "Java"], 2],
    ["What does CPU stand for?", ["Central Processing Unit", "Computer Processing Unit", "Central Program Unit", "Control Processing Unit"], 0],
    ["Which uses LIFO?", ["Queue", "Stack", "Array", "Tree"], 1],
    ["Which uses FIFO?", ["Stack", "Queue", "Tree", "Graph"], 1],
    ["Which is an operating system?", ["Python", "Windows", "HTML", "SQL"], 1],
    ["What does RAM stand for?", ["Random Access Memory", "Read Access Memory", "Rapid Access Memory", "Random Application Memory"], 0],
    ["Which is a web browser?", ["Chrome", "Python", "Linux", "Java"], 0],
    ["What does AI stand for?", ["Automatic Internet", "Artificial Intelligence", "Advanced Internet", "Application Interface"], 1],
    ["Which language is popular for AI?", ["HTML", "Python", "CSS", "SQL"], 1],
    ["What does URL stand for?", ["Uniform Resource Locator", "Universal Resource Link", "User Resource Location", "Uniform Read Link"], 0],
    ["Which is a version control system?", ["Git", "HTML", "CSS", "Chrome"], 0],
    ["Which company developed Android?", ["Apple", "Microsoft", "Google", "IBM"], 2],
    ["Which language is used to style webpages?", ["Java", "CSS", "Python", "SQL"], 1],
    ["What does HTTP stand for?", ["Hyper Text Transfer Protocol", "High Text Transfer Program", "Hyper Tool Transfer Protocol", "Home Text Transfer Protocol"], 0],
    ["Which is a programming language?", ["HTML", "CSS", "Python", "XML"], 2],
    ["Which platform stores code repositories?", ["GitHub", "Instagram", "Chrome", "Windows"], 0],
    ["Which company developed Java?", ["Google", "Apple", "Sun Microsystems", "Microsoft"], 2]
];
let current = 0;
let score = 0;
let time = 20;
let timer;
const question = document.getElementById("question");
const answers = document.getElementById("answers");
function loadQuestion() {
    clearInterval(timer);
    time = 20;
    document.getElementById("time").textContent = time;
    question.textContent = questions[current][0];
    document.getElementById("number").textContent = current + 1;
    document.getElementById("progress").style.width =
        ((current + 1) / 20 * 100) + "%";
    answers.innerHTML = "";
    questions[current][1].forEach((answer, i) => {
        let button = document.createElement("button");
        button.className = "answer";
        button.textContent = answer;
        button.onclick = () => selectAnswer(button, i);
        answers.appendChild(button);
    });
    timer = setInterval(() => {
        time--;
        document.getElementById("time").textContent = time;
        if (time == 0) {
            clearInterval(timer);
            nextQuestion();
        }
    }, 1000);
}
function selectAnswer(button, answer) {
    clearInterval(timer);
    if (answer == questions[current][2]) {
        score++;
    }
    button.classList.add("selected");
    document.querySelectorAll(".answer").forEach(b => {
        b.disabled = true;
    });
}
function nextQuestion() {
    clearInterval(timer);
    if (current < 19) {
        current++;
        loadQuestion();
    } else {
        showResult();

    }
}
document.getElementById("next").onclick = nextQuestion;
function showResult() {
    document.querySelector(".quiz").innerHTML = `
        <div class="result">
            <h1>QUIZ COMPLETED</h1>
            <p>You finished all 20 questions.</p>
            <div class="final-score">
                ${score} / 20
            </div>
            <p>Your final score</p>
            <button id="next" onclick="location.reload()">
                Play Again →
            </button>
        </div>
    `;
}
loadQuestion();