const target = document.getElementById("target");
const scoreDisplay = document.getElementById("score");
const game = document.getElementById("game");

let score = 0;
let speed = 1000; // tiempo inicial (ms)

function moveTarget() {
  const maxX = game.clientWidth - target.clientWidth;
  const maxY = game.clientHeight - target.clientHeight;

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  target.style.left = x + "px";
  target.style.top = y + "px";
}

function gameLoop() {
  moveTarget();
  setTimeout(gameLoop, speed);
}

target.addEventListener("click", () => {
  score++;
  scoreDisplay.textContent = score;

  // aumenta dificultad
  if (speed > 200) {
    speed -= 50;
  }

  moveTarget(); // movimiento inmediato al hacer click
});

// iniciar juego
gameLoop();
target.addEventListener("touchstart", () => {
  score++;
  scoreDisplay.textContent = score;

  if (speed > 200) {
    speed -= 50;
  }

  moveTarget();
});