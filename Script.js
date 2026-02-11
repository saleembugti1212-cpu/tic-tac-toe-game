let board = ["", "", "", "", "", "", "", "", ""];
let player = "X";
let computer = "O";
let gameOver = false;

function play(cell, index) {
  if (board[index] !== "" || gameOver) return;

  // Player move
  board[index] = player;
  cell.innerHTML = player;

  if (checkWin(player)) {
    document.getElementById("result").innerText = "You Win 🎉";
    gameOver = true;
    return;
  }

  // Draw check
  if (board.every(c => c !== "")) {
    document.getElementById("result").innerText = "Draw 🤝";
    gameOver = true;
    return;
  }

  // Computer move (random)
  computerMove();
}

function computerMove() {
  let empty = board
    .map((v, i) => v === "" ? i : null)
    .filter(v => v !== null);

  let move = empty[Math.floor(Math.random() * empty.length)];
  board[move] = computer;
  document.querySelectorAll(".cell")[move].innerHTML = computer;

  if (checkWin(computer)) {
    document.getElementById("result").innerText = "Computer Wins 😢";
    gameOver = true;
  }
}

function checkWin(p) {
  const win = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];
  return win.some(c => c.every(i => board[i] === p));
}

function resetGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  document.querySelectorAll(".cell").forEach(c => c.innerHTML = "");
  document.getElementById("result").innerText = "";
  gameOver = false;
}