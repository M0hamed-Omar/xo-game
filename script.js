const cells = document.querySelectorAll(".cell");

let currentPlayer = "X";

function switchPlayer() {
  currentPlayer = currentPlayer === "X" ? "O" : "X";
}

function handleCellClick(event) {
  const cell = event.target;
  cell.textContent = currentPlayer;
  switchPlayer();
}

cells.forEach((cell) => cell.addEventListener("click", handleCellClick));