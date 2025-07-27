const startscreen = document.getElementById("start-screen");
const questionscreen = document.getElementById("question-screen");
const endscreen = document.getElementById('end-screen');
const startbutton = document.getElementById('start-button');
const questions= document.getElementById('questions');
const answerscontainer = document.getElementById('answers');
const current_question = document.getElementById('number');
const score = document.getElementById('score');
const total_question = document.getElementById('total-questions');
const final_score = document.getElementById('total-score');
const max_score = document.getElementById('max-questions');
const resultmessage = document.getElementById('remarks');
const restartbutton = document.getElementById('restart');
const progressbar = document.getElementById('progress');

const quizQuestions = [
  {
    question: "What is the capital of France?",
    answers: [
      { text: "London", correct: false },
      { text: "Berlin", correct: false },
      { text: "Paris", correct: true },
      { text: "Madrid", correct: false },
    ],
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Saturn", correct: false },
    ],
  },
  {
    question: "What is the largest ocean on Earth?",
    answers: [
      { text: "Atlantic Ocean", correct: false },
      { text: "Indian Ocean", correct: false },
      { text: "Arctic Ocean", correct: false },
      { text: "Pacific Ocean", correct: true },
    ],
  },
  {
    question: "Which of these is NOT a programming language?",
    answers: [
      { text: "Java", correct: false },
      { text: "Python", correct: false },
      { text: "Banana", correct: true },
      { text: "JavaScript", correct: false },
    ],
  },
  {
    question: "What is the chemical symbol for gold?",
    answers: [
      { text: "Go", correct: false },
      { text: "Gd", correct: false },
      { text: "Au", correct: true },
      { text: "Ag", correct: false },
    ],
  },
];
let current_questioncount=0;
let scorecount=0;
let answerDisabled = false;


total_question.textContent= quizQuestions.length;
max_score.textContent= quizQuestions.length;

startbutton.addEventListener("click", startquiz)
restartbutton.addEventListener("click", restartquiz)

function startquiz(){
    current_questioncount=0;
    scorecount=0;
    score.textContent=scorecount;

    startscreen.classList.remove("active");
    questionscreen.classList.add("active");

    showquestions()
}

function showquestions(){
      answerDisabled = false;
      const currentquestion = quizQuestions[current_questioncount];
      current_question.textContent=current_questioncount + 1;
      const progresspercent= ((current_questioncount +1)/ quizQuestions.length) *100;
      progressbar.style.width= progresspercent + "%";
      questions.textContent= currentquestion.question

      answerscontainer.innerHTML="";
      console.log("Answers container element:", answerscontainer);
        currentquestion.answers.forEach((answer) =>{
        const button=document.createElement("button")
        button.textContent=answer.text
        button.classList.add("answer-button")
        button.dataset.correct=answer.correct
        button.addEventListener("click",selectanswer)

        answerscontainer.appendChild(button)
})
}
function selectanswer(){
    if(answerDisabled) return
    answerDisabled=true;
    
    const selectedbutton = event.target
    const correctanswer= selectedbutton.dataset.correct==="true";

    Array.from(answerscontainer.children).forEach((button) => {
        if(button.dataset.correct==='true'){button.classList.add('correct')}
        else {button.classList.add('incorrect')}
    });

    if(correctanswer){
        scorecount++
        score.textContent=scorecount
    }
    setTimeout(()=>{
        current_questioncount++
        if(current_questioncount<quizQuestions.length){
            showquestions()
        }
        else{ showresults()}
    },1000)
}

function showresults(){
    questionscreen.classList.remove('active')
    endscreen.classList.add('active')

    final_score.textContent =scorecount
    max_score.textContent= quizQuestions.length

    let percentscore= scorecount/quizQuestions.length *100
    if(percentscore===100){
        resultmessage.textContent= "Awsome! You scored a Perfect 100!"
    }
    else if(percentscore>80){
        resultmessage.textContent= "Great! You know your stuff!"
    }
    else if(percentscore>60){
        resultmessage.textContent= "Good job! keep practicing!"
    }
    else if(percentscore>40){
        resultmessage.textContent= "Well you just need a little work!"
    }
    else{
         resultmessage.textContent= "Don't give up!keep working!"
    }

}

function restartquiz(){
    endscreen.classList.remove('active')
    startscreen.classList.add('active')
    
}

