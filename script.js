let TOTAL_CHAMBERS = parseInt(localStorage.getItem("chambers")) || 6;
let BULLET_COUNT = parseInt(localStorage.getItem("bullets")) || 2;

let chambers = [];
let currentIndex = 0;
let gameOver = false;
let round = 1;
let score = 0;

const statusText = document.getElementById("status");
const chambersDiv = document.getElementById("chambers");
const bulletsInfo = document.getElementById("bulletsInfo");
const roundInfo = document.getElementById("roundInfo");
const scoreInfo = document.getElementById("scoreInfo");

const spinBtn = document.getElementById("spinBtn");
const shootBtn = document.getElementById("shootBtn");
const resetBtn = document.getElementById("resetBtn");

const clickSound = document.getElementById("clickSound");
const bangSound = document.getElementById("bangSound");

function initGame() {
  chambers = Array(TOTAL_CHAMBERS).fill(false);

  let bulletCount = BULLET_COUNT;

  for (let i = 0; i < bulletCount; i++) {
    let index;
    do {
      index = Math.floor(Math.random() * TOTAL_CHAMBERS);
    } while (chambers[index]);
    chambers[index] = true;
  }

  currentIndex = Math.floor(Math.random() * TOTAL_CHAMBERS);
  gameOver = false;
  round = 1;
  score = 0;

  statusText.textContent = "Spin the chamber...";
  bulletsInfo.textContent = `Bullets: ${BULLET_COUNT}`;
  roundInfo.textContent = `Round: ${round}`;
  scoreInfo.textContent = `Score: ${score}`;

  shootBtn.disabled = true;

  renderChambers(false);
}

function renderChambers(reveal = false) {
  chambersDiv.innerHTML = "";

  chambers.forEach((hasBullet, index) => {
    const div = document.createElement("div");
    div.classList.add("chamber");

    if (index === currentIndex) {
      div.classList.add("current");
    }

    if (reveal && hasBullet) {
      div.classList.add("bullet");
    }

    chambersDiv.appendChild(div);
  });
}

spinBtn.onclick = () => {
  if (gameOver) return;

  shootBtn.disabled = true;
  statusText.textContent = "Spinning...";


  setTimeout(() => {
    currentIndex = Math.floor(Math.random() * TOTAL_CHAMBERS);
    statusText.textContent = "Ready to fire...";
    shootBtn.disabled = false;
    renderChambers();
  }, 600);
};

shootBtn.onclick = () => {
  if (gameOver) return;

  if (chambers[currentIndex]) {
    bangSound.play();
    statusText.textContent = "💀 BANG! You're dead.";
    gameOver = true;
    renderChambers(true);
  } else {
    clickSound.play();
    statusText.textContent = "😮 Click... safe!";
    currentIndex = (currentIndex + 1) % TOTAL_CHAMBERS;

    round++;
    score += 10;

    roundInfo.textContent = `Round: ${round}`;
    scoreInfo.textContent = `Score: ${score}`;

    renderChambers();
  }
};

resetBtn.onclick = () => {
  initGame();
};

initGame();

if (BULLET_COUNT >= TOTAL_CHAMBERS) {
  alert("Invalid settings! Resetting to default.");
  TOTAL_CHAMBERS = 6;
  BULLET_COUNT = 2;
}