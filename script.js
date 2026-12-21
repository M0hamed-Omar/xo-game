const cells = document.querySelectorAll(".cell");

let currentPlayer = "X";
const boardState = ["", "", "", "", "", "", "", "", ""];

function switchPlayer() {
  currentPlayer = currentPlayer === "X" ? "O" : "X";
}

function handleCellClick(event) {
  const cell = event.target;
  const index = Number(cell.dataset.index);

  if (boardState[index] !== "") {
    return;
  }

  boardState[index] = currentPlayer;
  cell.textContent = currentPlayer;
  switchPlayer();
}

cells.forEach((cell) => cell.addEventListener("click", handleCellClick));