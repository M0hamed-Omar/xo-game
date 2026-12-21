const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

const winningCombinations = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6]             // diagonals
];

let currentPlayer = "X";
let gameOver = false;
const boardState = ["", "", "", "", "", "", "", "", ""];

function switchPlayer() {
  currentPlayer = currentPlayer === "X" ? "O" : "X";
}

function findWinningCombination() {
  return winningCombinations.find((combination) =>
    combination.every((index) => boardState[index] === currentPlayer)
  );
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
      return;
    }
  
    if (boardState.every((value) => value !== "")) {
      statusText.textContent = "It's a draw!";
      gameOver = true;
      return;
    }
  
    switchPlayer();
  }

cells.forEach((cell) => cell.addEventListener("click", handleCellClick));