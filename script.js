const screens = document.querySelectorAll(".screen");

function showScreen(id) {
  screens.forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// 🎬 Splash → Instructions
setTimeout(() => showScreen("instructions"), 2000);

function showLevels() {
  showScreen("levels");
}

// 🎮 VARIABLES
const gameArea = document.getElementById("gameArea");
const basket = document.getElementById("basket");

let basketX = 120;
let score = 0;
let time = 0;
let lives = 0;
let speed = 1000;
let gameRunning = false;

let timerInterval;

// 🧸 Objects
const objects = ["🧸","🐻","🐶","🐱","🐼","🐰","💣","❤️"];

// 🎯 START GAME
function startGame(level) {
  showScreen("game");

  score = 0;
  time = 0;
  lives = 0;

  updateLifeBar();

  if (level === "easy") speed = 1000;
  if (level === "medium") speed = 700;
  if (level === "hard") speed = 400;

  document.getElementById("score").textContent = score;
  document.getElementById("time").textContent = "0s";

  gameRunning = true;

  document.getElementById("bgMusic").play();

  // ⏱ Survival Timer
  timerInterval = setInterval(() => {
    if (!gameRunning) return;

    time++;
    document.getElementById("time").textContent = time + "s";
  }, 1000);

  gameLoop();
}

// 🔁 LOOP
function gameLoop() {
  if (!gameRunning) return;

  createItem();
  setTimeout(gameLoop, speed);
}

// 🎨 CREATE ITEM
function createItem() {
  const item = document.createElement("div");
  item.classList.add("item");

  const random = objects[Math.floor(Math.random() * objects.length)];
  item.textContent = random;

  item.dataset.type =
    random === "💣" ? "bomb" :
    random === "❤️" ? "life" : "good";

  item.style.left = Math.random() * 300 + "px";
  gameArea.appendChild(item);

  let top = 0;

  let fall = setInterval(() => {
    top += 5;
    item.style.top = top + "px";

    let left = item.offsetLeft;

    // 🎯 CATCH
    if (top > 370 && left > basketX && left < basketX + 70) {

      if (item.dataset.type === "bomb") {
        if (lives > 0) {
          lives--;
          updateLifeBar();
        } else {
          endGame("💥 Bomb!");
        }
      }

      else if (item.dataset.type === "life") {
        lives++;
        updateLifeBar();
      }

      else {
        score++;
        document.getElementById("score").textContent = score;
      }

      item.remove();
      clearInterval(fall);
    }

    if (top > 420) {
      item.remove();
      clearInterval(fall);
    }

  }, 50);
}

// ❤️ UPDATE LIFE
function updateLifeBar() {
  const bar = document.getElementById("lifeBar");
  bar.innerHTML = "Lives: " + "❤️".repeat(lives);
}

// 🛑 END GAME
function endGame(msg) {
  gameRunning = false;
  clearInterval(timerInterval);

  document.getElementById("bgMusic").pause();

  alert(
    msg +
    "\n⏱ Time: " + time + " seconds" +
    "\n🎯 Score: " + score
  );

  location.reload();
}

// 🖱 Mouse
gameArea.addEventListener("mousemove", (e) => {
  const rect = gameArea.getBoundingClientRect();
  basketX = e.clientX - rect.left - 35;

  if (basketX < 0) basketX = 0;
  if (basketX > 250) basketX = 250;

  basket.style.left = basketX + "px";
});

// 📱 Touch
gameArea.addEventListener("touchmove", (e) => {
  const rect = gameArea.getBoundingClientRect();
  basketX = e.touches[0].clientX - rect.left - 35;

  if (basketX < 0) basketX = 0;
  if (basketX > 250) basketX = 250;

  basket.style.left = basketX + "px";
});