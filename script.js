const screens = document.querySelectorAll(".screen");
const homeScreen = document.getElementById("home-screen");
const charScreen = document.getElementById("character-screen");
const gameScreen = document.getElementById("game-screen");
const quizScreen = document.getElementById("quiz-screen");
const gameOverScreen = document.getElementById("gameover-screen");

const startBtn = document.getElementById("start-btn");
const charBtn = document.getElementById("char-btn");
const backHome = document.getElementById("back-home");
const pauseBtn = document.getElementById("pause-btn");
const restartBtn = document.getElementById("restart-btn");
const homeBtn = document.getElementById("home-btn");
const restartGame = document.getElementById("restart-game");
const homeFromOver = document.getElementById("home-from-over");

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let gameInterval,
  obstacleX,
  score,
  highscore,
  gravity,
  playerY,
  jumpSpeed,
  jumping,
  speed,
  paused;
let selectedChar = "green";

// pertanyaan kuis
const questions = [
  { q: "Ibukota Indonesia?", a: "jakarta" },
  { q: "5 + 3 x 2 = ?", a: "11" },
  { q: "Hewan pemakan tumbuhan disebut?", a: "herbivora" },
];

function showScreen(id) {
  screens.forEach((s) => s.classList.remove("active"));
  id.classList.add("active");
}

function initGame() {
  score = 0;
  gravity = 1.2;
  playerY = 220;
  jumpSpeed = 0;
  jumping = false;
  speed = 5;
  obstacleX = canvas.width;
  paused = false;
  highscore = localStorage.getItem("highscore") || 0;
  document.getElementById("score").innerText = `Score: ${score}`;
  document.getElementById("highscore").innerText = `Highscore: ${highscore}`;
  clearInterval(gameInterval);
  gameInterval = setInterval(update, 20);
}

function update() {
  if (paused) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Karakter
  ctx.fillStyle = selectedChar;
  ctx.fillRect(100, playerY, 40, 40);

  // Obstacle
  ctx.fillStyle = "white";
  ctx.fillRect(obstacleX, 240, 30, 30);

  // Gerakan obstacle
  obstacleX -= speed;

  if (obstacleX < -30) {
    obstacleX = canvas.width + Math.random() * 200;
    score++;
    if (score % 5 === 0) speed += 0.5; // makin cepat
  }

  // Gravitasi
  if (jumping) {
    playerY += jumpSpeed;
    jumpSpeed += gravity;
    if (playerY >= 220) {
      playerY = 220;
      jumping = false;
    }
  }

  // Tabrakan
  if (obstacleX < 130 && obstacleX + 30 > 100 && playerY + 40 > 240) {
    clearInterval(gameInterval);
    showQuiz();
  }

  // Update skor
  document.getElementById("score").innerText = `Score: ${score}`;
}

function jump() {
  if (!jumping) {
    jumping = true;
    jumpSpeed = -15;
  }
}

document.addEventListener("keydown", (e) => {
  if (e.code === "Space") jump();
});

pauseBtn.onclick = () => (paused = !paused);
restartBtn.onclick = () => initGame();
homeBtn.onclick = () => showScreen(homeScreen);
restartGame.onclick = () => {
  showScreen(gameScreen);
  initGame();
};
homeFromOver.onclick = () => showScreen(homeScreen);

startBtn.onclick = () => {
  showScreen(gameScreen);
  initGame();
};
charBtn.onclick = () => showScreen(charScreen);
backHome.onclick = () => showScreen(homeScreen);

// Pilih karakter
document.querySelectorAll(".char").forEach((btn) => {
  btn.onclick = () => {
    selectedChar = btn.dataset.char;
    showScreen(gameScreen);
    initGame();
  };
});

// --- QUIZ ---
const questionEl = document.getElementById("question");
const answerEl = document.getElementById("answer");
const submitBtn = document.getElementById("submit-answer");

let currentQuestion;

function showQuiz() {
  currentQuestion = questions[Math.floor(Math.random() * questions.length)];
  questionEl.innerText = currentQuestion.q;
  answerEl.value = "";
  showScreen(quizScreen);
}

submitBtn.onclick = () => {
  const ans = answerEl.value.trim().toLowerCase();
  if (ans === currentQuestion.a) {
    // lanjut game
    showScreen(gameScreen);
    obstacleX = canvas.width;
    gameInterval = setInterval(update, 20);
  } else {
    gameOver();
  }
};

function gameOver() {
  showScreen(gameOverScreen);
  document.getElementById("final-score").innerText = `Skor Akhir: ${score}`;
  if (score > highscore) {
    localStorage.setItem("highscore", score);
  }
}

document.getElementById("jump-btn").onclick = () => jump();
