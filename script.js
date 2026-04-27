const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const optionContainer = document.getElementById("option-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionSpan = document.getElementById("total-question");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const buttonRestart = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

const quizQuestions = [
  {
    question: "Apa nama algoritma yang digunakan Google Search untuk menentukan peringkat halaman web berdasarkan popularitas dan otoritas?",
    answers:[
      {text:"PageRank", correct:true},
      {text:"DeepMind", correct:false},
      {text:"AdSense", correct:false},
      {text:"Hummingbird", correct:false},
    ]
  },
  {
    question: "Negara manakah yang pertama kali memberikan hak suara kepada perempuan pada tahun 1893?",
    answers:[
      {text:"Amerika Serikat", correct:false},
      {text:"Selandia Baru", correct:true},
      {text:"Inggris", correct:false},
      {text:"Swedia", correct:false},
    ]
  },
  {
    question: "Dalam ekonomi, situasi di mana harga barang naik secara umum dan nilai mata uang turun disebut...",
    answers:[
      {text:"Deflasi", correct:false},
      {text:"Resesi", correct:false},
      {text:"Inflasi", correct:true},
      {text:"Stagnasi", correct:false},
    ]
  },
  {
    question: "Protokol keamanan apa yang digunakan untuk mengenkripsi data antara web browser dan server (ditandai dengan ikon gembok)?",
    answers:[
      {text:"HTTP", correct:false},
      {text:"FTP", correct:false},
      {text:"SMTP", correct:false},
      {text:"HTTPS", correct:true},
    ]
  },
  {
    question: "Siapakah ilmuwan yang mengembangkan teori relativitas umum?",
    answers:[
      {text:"Isaac Newton", correct:false},
      {text:"Albert Einstein", correct:true},
      {text:"Nikola Tesla", correct:false},
      {text:"Stephen Hawking", correct:false},
    ]
  },
];

let currentQuestionIndex = 0;
let score = 0;
let answerDisabled = false;

totalQuestionSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

// Event Listener

startButton.addEventListener("click", startQuiz);
buttonRestart.addEventListener("click", restartQuiz);

function startQuiz(){
  // reset vars
  currentQuestionIndex = 0;
  score = 0;
  scoreSpan.textContent=0;

  startScreen.classList.remove("active");
  quizScreen.classList.add("active");

  showQuestion();
};


function showQuestion(){
  answerDisabled = false;

  const currentQuestion = quizQuestions[currentQuestionIndex];

  currentQuestionSpan.textContent = currentQuestionIndex + 1

  const progressPercent = (currentQuestionIndex / quizQuestions.length)* 100;
  progressBar.style.width = progressPercent + "%"

  questionText.textContent = currentQuestion.question

  // todo: explain this in a second
  optionContainer.innerHTML = "";

  currentQuestion.answers.forEach(answer => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("option-btn");

    // what is dataset
    button.dataset.correct = answer.correct;

    button.addEventListener("click", selectAnswer);

    optionContainer.appendChild(button);

  })
}

function selectAnswer(event) {
  // optimization check
  if(answerDisabled) return
  
  answerDisabled = true;

  const selectedButton = event.target;
  const isCorrect = selectedButton.dataset.correct ==="true"

  Array.from(optionContainer.children).forEach(button=> {
    if(button.dataset.correct ==="true") {
      button.classList.add("correct");
    }else if (button === selectedButton){
      button.classList.add("incorrect");
    }
  });

  if(isCorrect) {
    score++;
    scoreSpan.textContent = score;
  }
    setTimeout(() => {
      currentQuestionIndex++;

      // check if there are more questions or if the quiz is over
      if(currentQuestionIndex < quizQuestions.length){
        showQuestion();
      }else{
        showResults();
      }
    },1000)
}

function showResults() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");

  finalScoreSpan.textContent = score;

  const percentage = (score/quizQuestions.length)* 100;

  if(percentage === 100){
    resultMessage.textContent = "Perfect";
  } else if (percentage >= 80) {
    resultMessage.textContent ="Great Job!"
  } else if (percentage >= 60) {
    resultMessage.textContent ="Good Job!"
  } else if (percentage >= 40) {
    resultMessage.textContent ="Not Bad!"
  } else {
    resultMessage.textContent ="Keep study"
  }
}

function restartQuiz(){
  resultScreen.classList.remove("active");

  startQuiz();
}