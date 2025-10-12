const canvas = document.getElementById("gameCanvas");
const context = canvas.getContext("2d");

const box = 20; // the size of box
let snake = [{ x: 9 * box, y: 10 * box }]; // the size of snake
let direction = null; // the snake direction first of the game
let food = {
  x: Math.floor(Math.random() * 20) * box,
  y: Math.floor(Math.random() * 20) * box,
};

let score = 0;
let highScore = localStorage.getItem("snakeHighScore") || 0;
document.getElementById("highScore").textContent = highScore;

// the snake controller
document.addEventListener("keydown", function (e) {
  if (e.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
  else if (e.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
  else if (e.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
  else if (e.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
});

function draw() {
  context.clearRect(0, 0, canvas.width, canvas.height);

  // drawing the snake
  for (let i = 0; i < snake.length; i++) {
    context.fillStyle = i === 0 ? "#00ff88" : "#00cc66";
    context.strokeStyle = "#111";
    context.fillRect(snake[i].x, snake[i].y, box, box);
    context.strokeRect(snake[i].x, snake[i].y, box, box);
  }

  // drawing the food
  context.fillStyle = "#ff3333";
  context.fillRect(food.x, food.y, box, box);

  // the snake movement
  let snakeX = snake[0].x;
  let snakeY = snake[0].y;
  if (direction === "LEFT") snakeX -= box;
  if (direction === "UP") snakeY -= box;
  if (direction === "RIGHT") snakeX += box;
  if (direction === "DOWN") snakeY += box;

  // checks if the food is eaten
  if (snakeX === food.x && snakeY === food.y) {
    score++;
    document.getElementById("score").textContent = score;

    // update the high score
    if (score > highScore) {
      highScore = score;
      localStorage.setItem("snakeHighScore", highScore);
      document.getElementById("highScore").textContent = highScore;
    }

    // the new food
    food = {
      x: Math.floor(Math.random() * 20) * box,
      y: Math.floor(Math.random() * 20) * box,
    };

    // speeding up slightly afterwards
    clearInterval(game);
    game = setInterval(draw, Math.max(60, 150 - score * 2));
  } else {
    snake.pop();
  }

  let newHead = { x: snakeX, y: snakeY };

  // the game over conditions
  if (
    snakeX < 0 ||
    snakeY < 0 ||
    snakeX >= canvas.width ||
    snakeY >= canvas.height ||
    crash(newHead, snake)
  ) {
    clearInterval(game);
    alert("Game Over! Final Score: " + score);
    window.location.reload();
  }

  snake.unshift(newHead);
}

function crash(head, array) {
  for (let i = 0; i < array.length; i++) {
    if (head.x === array[i].x && head.y === array[i].y) {
      return true;
    }
  }
  return false;
}

let game = setInterval(draw, 150);

document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("backtoMenu").addEventListener("click", function () {
    window.location.href = "./snake.html";
  });
});
