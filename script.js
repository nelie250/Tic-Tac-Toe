let btn = document.querySelector('#startBtn');
let gameOver = false;

btn.addEventListener('click', () => {
  playGame();
  btn.style.display = 'none';
});

document.getElementById('restartBtn').addEventListener('click', () => {
  Gameboard.reset();
  GameController.reset();
  document.getElementById('message').textContent = "";
  gameOver = false;
  playGame();
});

const Player = (name, marker) => ({ name, marker });

const Gameboard = (() => {
  let board = [" "," "," "," "," "," "," "," "," "];

  const getBoard = () => board.slice();
  const reset = () => { board = [" "," "," "," "," "," "," "," "," "]; };
  const setCell = (index, marker) => {
    if (board[index] === " ") {
      board[index] = marker;
      return true;
    }
    return false;
  };
  const isFull = () => board.every(c => c !== " ");

  const print = () => {
    const gridContainer = document.querySelector('.grid-container');
    gridContainer.innerHTML = "";

    board.forEach((cell, index) => {
      const spaceDiv = document.createElement('div');
      spaceDiv.classList.add('grid');
      spaceDiv.textContent = cell;

      spaceDiv.addEventListener('click', () => {
        if (gameOver) return;

        const currentMarker = GameController.getCurrentPlayer().marker;
        const result = GameController.playRound(index); 
        if (result.moved) {
          spaceDiv.textContent = currentMarker;
        }
        if (result.win || result.draw) {
          gameOver = true; 
        }
      });
      gridContainer.append(spaceDiv);
    });
  };
  return { getBoard, reset, setCell, isFull, print };
})();

const GameController = (() => {
  const player1 = Player("Player X", "X");
  const player2 = Player("Player O", "O");
  let currentPlayer = player1;

  const winningCombos = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  const switchPlayer = () => {
    currentPlayer = currentPlayer === player1 ? player2 : player1;
  };

  const getCurrentPlayer = () => currentPlayer;

  const checkWinner = () => {
    const b = Gameboard.getBoard();
    for (const [a, b2, c] of winningCombos) {
      if (b[a] !== " " && b[a] === b[b2] && b[a] === b[c]) {
        return { marker: b[a], combo: [a, b2, c] };
      }
    }
    return null;
  };

  const playRound = (position) => {
  
    if (!Gameboard.setCell(position, currentPlayer.marker)) {
      return { moved: false };
    }

    const message = document.getElementById('message');
    const win = checkWinner();

    if (win) {
      message.textContent = `${currentPlayer.name} wins!`;
      return { moved: true, win: true, combo: win.combo };
    }

    if (Gameboard.isFull()) {
      message.textContent = "It's a draw!";
      return { moved: true, draw: true };
    }

    switchPlayer();
    return { moved: true };
  };

  const reset = () => { currentPlayer = player1; };

  return { getCurrentPlayer, playRound, reset };
})();

function playGame() {
  Gameboard.print();
}
