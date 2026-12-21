const cells = document.querySelectorAll(".cell");

let currentPlayer = "X";

function handleCellClick(event) {
  const cell = event.target;
  cell.textContent = currentPlayer;
}

cells.forEach((cell) => cell.addEventListener("click", handleCellClick));