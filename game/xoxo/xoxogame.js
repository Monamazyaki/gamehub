const cells = document.querySelectorAll(".cell");
const status = document.getElementById("status");
const resetBtn = document.getElementById("reset");

let board = Array(9).fill("");
let currentPlayer = "X";
let gameOver = false;

const winCombos = [
  [0, 1, 2],[3, 4, 5],[6, 7, 8], // (-)
  [0, 3, 6],[1, 4, 7],[2, 5, 8], // (|)
  [0, 4, 8],[2, 4, 6], // (/) & (\)
];

function checkWin(player) {
  return winCombos.some((combo) =>
    combo.every((index) => board[index] === player)
  );
}

function checkTie() {
  return board.every((cell) => cell !== "");
}

function handleClick(e) {
  const index = e.target.dataset.index;
  if (board[index] === "" && !gameOver) {
    board[index] = currentPlayer;
    e.target.textContent = currentPlayer;

    if (checkWin(currentPlayer)) {
      status.textContent = currentPlayer + " Wins!";
      gameOver = true;
    } else if (checkTie()) {
      status.textContent = "It's a Tie!";
      gameOver = true;
    } else {
      currentPlayer = currentPlayer === "X" ? "O" : "X";
      status.textContent = currentPlayer + "'s Turn";
    }
  }
}

cells.forEach((cell) => cell.addEventListener("click", handleClick));

resetBtn.addEventListener("click", () => {
  board = Array(9).fill("");
  cells.forEach((cell) => (cell.textContent = ""));
  currentPlayer = "X";
  gameOver = false;
  status.textContent = "X's Turn";
});

document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("backToMenu").addEventListener("click", () => {
    window.location.href = "./xoxo.html";
  });
});
