const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartButton = document.getElementById("restart-btn");
const resetButton = document.getElementById("reset-btn");

const winningCombinations = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6]             // diagonals
];

let currentPlayer = "X";
let gameOver = false;
const boardState = ["", "", "", "", "", "", "", "", ""];
const scores = { X: 0, O: 0, draw: 0 };

function switchPlayer() {
  currentPlayer = currentPlayer === "X" ? "O" : "X";
}

function findWinningCombination() {
  return winningCombinations.find((combination) =>
    combination.every((index) => boardState[index] === currentPlayer)
  );
}

function updateScoreboard() {
  document.getElementById("score-x").textContent = scores.X;
  document.getElementById("score-o").textContent = scores.O;
  document.getElementById("score-draw").textContent = scores.draw;
}

function handleCellClick(event) {
  const cell = event.target;
  const index = Number(cell.dataset.index);

  if (gameOver || boardState[index] !== "") {
    return;
  }

  boardState[index] = currentPlayer;
  cell.textContent = currentPlayer;

  const winningCombination = findWinningCombination();

  if (winningCombination) {
    winningCombination.forEach((i) => cells[i].classList.add("winner"));
    statusText.textContent = `Player ${currentPlayer} wins!`;
    gameOver = true;
    scores[currentPlayer]++;
    updateScoreboard();
    return;
  }

  if (boardState.every((value) => value !== "")) {
    statusText.textContent = "It's a draw!";
    gameOver = true;
    scores.draw++;
    updateScoreboard();
    return;
  }

  switchPlayer();
}

function restartGame() {
  boardState.fill("");
  currentPlayer = "X";
  gameOver = false;
  statusText.textContent = "\u00A0";

  cells.forEach((cell) => {
    cell.textContent = "";
    cell.classList.remove("winner");
  });
}

function resetScores() {
  scores.X = 0;
  scores.O = 0;
  scores.draw = 0;
  updateScoreboard();
}

cells.forEach((cell) => cell.addEventListener("click", handleCellClick));
restartButton.addEventListener("click", restartGame);
resetButton.addEventListener("click", resetScores);