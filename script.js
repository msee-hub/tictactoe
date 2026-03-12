const WINS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
  [0, 4, 8], [2, 4, 6],             // diagonals
];

let board, currentPlayer, gameOver;

const cells = document.querySelectorAll('.cell');
const statusEl = document.getElementById('status');
const playAgainBtn = document.getElementById('play-again');

function init() {
  board = Array(9).fill(null);
  currentPlayer = 'M';
  gameOver = false;

  cells.forEach(cell => {
    cell.textContent = '';
    cell.className = 'cell';
    cell.disabled = false;
  });

  setStatus(`Player <span class="${currentPlayer.toLowerCase()}">${currentPlayer}</span>'s turn`);
  playAgainBtn.classList.add('hidden');
}

function setStatus(html) {
  statusEl.innerHTML = html;
}

function checkWinner() {
  for (const [a, b, c] of WINS) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line: [a, b, c] };
    }
  }
  if (board.every(Boolean)) return { winner: null, draw: true };
  return null;
}

function handleClick(e) {
  const idx = Number(e.target.dataset.index);
  if (gameOver || board[idx]) return;

  board[idx] = currentPlayer;
  const cell = e.target;
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer.toLowerCase());
  cell.disabled = true;

  const result = checkWinner();

  if (result) {
    gameOver = true;
    cells.forEach(c => (c.disabled = true));
    playAgainBtn.classList.remove('hidden');

    if (result.draw) {
      setStatus("It's a draw!");
    } else {
      result.line.forEach(i => {
        cells[i].classList.add('win');
      });
      setStatus(`Player <span class="${result.winner.toLowerCase()}">${result.winner}</span> wins!`);
    }
  } else {
    currentPlayer = currentPlayer === 'M' ? 'S' : 'M';
    setStatus(`Player <span class="${currentPlayer.toLowerCase()}">${currentPlayer}</span>'s turn`);
  }
}

cells.forEach(cell => cell.addEventListener('click', handleClick));
playAgainBtn.addEventListener('click', init);

init();
