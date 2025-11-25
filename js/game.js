import formatData from "./helper.js";

const leve = localStorage.getItem("level") || "medium";
const URL = `https://opentdb.com/api.php?amount=10&category=18&difficulty=${leve}&type=multiple`;
const CORRECT_BONUS = 10;
const loader = document.getElementById("loader");
const container = document.getElementById("container");
const questionText = document.getElementById("question-text");
const answerList = document.querySelectorAll(".answer-text");
const scoreText = document.getElementById("score");
const nextBtn = document.getElementById("next-btn");
const finishBtn = document.getElementById("finish-btn");
const questionNumber = document.getElementById("question-number");
const errorMessage = document.getElementById("errorMessage");

let formattedDate = null;
let questionIndex = 0;
let correctAnswer = null;
let isAccepted = true;
let score = 0;


const fetchData = async () => {
    try {
        const response = await fetch(URL);
        const json = await response.json();
        formattedDate = formatData(json.results);
        start();    
    } catch (err) {
        loader.style.display = "none";
        errorMessage.style.display = "block";
    }
};

const start = () => {
    showQuestion();
    loader.style.display = "none";
    container.style.display = "block"; 
};

const showQuestion = () => {
    const { question, answers, correctAnswerIndex } = formattedDate[questionIndex];
    questionNumber.innerText = questionIndex + 1;
    questionText.innerText = question;
    correctAnswer = correctAnswerIndex;
    answerList.forEach((button, index) => {
        button.innerText = answers[index];
    });
};

const checkAnswer = (event, index) => {
    if(!isAccepted) return;
    isAccepted = false;
    const isCorrect = index === correctAnswer;
    if(isCorrect) {
        event.target.classList.add("correct");
        score += CORRECT_BONUS;
        scoreText.innerText = score;
    } else {
        event.target.classList.add("incorrect");
        answerList[correctAnswer].classList.add("correct");
    }
};

const nextHandler = () => {
    questionIndex++;
    if(questionIndex < formattedDate.length){
        isAccepted = true;
        showQuestion();
        removeClasses();
        if(questionIndex === formattedDate.length - 1){
            nextBtn.style.display = "none";
        }
    } else {
        nextBtn.style.display = "none";
    }
};

const finishHandler = () => {
    localStorage.removeItem("level");
    localStorage.setItem("score", JSON.stringify(score));
    window.location.assign("end.html");
};


const removeClasses = () => {
    answerList.forEach(button => button.className = "answer-text");
};

window.addEventListener("load", fetchData);
answerList.forEach((button, index) => {
    button.addEventListener("click", (event) => checkAnswer(event, index));
});
nextBtn.addEventListener("click", nextHandler);
finishBtn.addEventListener("click", finishHandler);
