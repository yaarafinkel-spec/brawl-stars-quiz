let questions = [];
let currentQuestion = 0;
let score = 0;
let answered = false;

// DOM elements
const startScreen   = document.getElementById("start-screen");
const quizEl        = document.getElementById("quiz");
const resultsEl     = document.getElementById("results");
const questionEl    = document.getElementById("question");
const imageEl       = document.getElementById("question-image");
const answersEl     = document.getElementById("answers");
const feedbackEl    = document.getElementById("feedback");
const nextBtn       = document.getElementById("next-btn");
const progressEl    = document.getElementById("progress");
const scoreEl       = document.getElementById("score");
const finalScoreEl  = document.getElementById("final-score");
const finalMessageEl= document.getElementById("final-message");
const restartBtn    = document.getElementById("restart-btn");

// --- Shuffle (Fisher-Yates) ---
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// --- Start game ---
function startGame(mode) {
  startScreen.style.display = "none";
  quizEl.style.display = "block";

  const shuffled = shuffle(ALL_QUESTIONS);
  questions = mode === 10 ? shuffled.slice(0, 10) : shuffled;

  currentQuestion = 0;
  score = 0;
  nextBtn.textContent = "שאלה הבאה >";
  loadQuestion();
}

// --- Load question ---
function loadQuestion() {
  answered = false;
  feedbackEl.textContent = "";
  feedbackEl.className = "feedback";
  nextBtn.style.display = "none";

  const q = questions[currentQuestion];
  progressEl.textContent = `שאלה ${currentQuestion + 1} מתוך ${questions.length}`;
  scoreEl.textContent = `ניקוד: ${score}`;
  questionEl.textContent = q.question;

  // Show or hide image
  if (q.image) {
    imageEl.src = q.image;
    imageEl.style.display = "block";
  } else {
    imageEl.style.display = "none";
    imageEl.src = "";
  }

  answersEl.innerHTML = "";
  q.answers.forEach((answer, index) => {
    const btn = document.createElement("button");
    btn.className = "answer-btn";
    btn.textContent = answer;
    btn.addEventListener("click", () => selectAnswer(index, btn));
    answersEl.appendChild(btn);
  });

  if (currentQuestion === questions.length - 1) {
    nextBtn.textContent = "סיום";
  }
}

// --- Select answer ---
function selectAnswer(index, btn) {
  if (answered) return;
  answered = true;

  const correct = questions[currentQuestion].correct;
  const allBtns = answersEl.querySelectorAll(".answer-btn");
  allBtns.forEach(b => b.disabled = true);

  if (index === correct) {
    btn.classList.add("correct");
    feedbackEl.textContent = "נכון! 🎯";
    feedbackEl.className = "feedback correct-text";
    score++;
    scoreEl.textContent = `ניקוד: ${score}`;
  } else {
    btn.classList.add("wrong");
    allBtns[correct].classList.add("correct");
    feedbackEl.textContent = "לא נכון...";
    feedbackEl.className = "feedback wrong-text";
  }

  nextBtn.style.display = "block";
}

// --- Show results ---
function showResults() {
  quizEl.style.display = "none";
  resultsEl.style.display = "block";
  finalScoreEl.textContent = `${score} / ${questions.length}`;

  const pct = score / questions.length;
  let message;
  if (pct === 1)       message = "מושלם! אתה אלוף בראול סטארס! 🏆";
  else if (pct >= 0.8) message = "כל הכבוד! אתה שחקן מנוסה מאוד! ⭐";
  else if (pct >= 0.6) message = "לא רע! עוד קצת תרגול ותגיע לשם 💪";
  else if (pct >= 0.4) message = "יש מה לשפר — בוא נשחק עוד! 🎮";
  else                  message = "הגיע הזמן לשחק יותר! 🎮";

  finalMessageEl.textContent = message;
}

// --- Events ---
document.getElementById("mode-10").addEventListener("click", () => startGame(10));
document.getElementById("mode-50").addEventListener("click", () => startGame(50));

nextBtn.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showResults();
  }
});

restartBtn.addEventListener("click", () => {
  resultsEl.style.display = "none";
  startScreen.style.display = "block";
});
