const Player = (name, marker) => {
  return { name, marker };
};

const Gameboard = (() => {
  let board = [" ", " ", " ", " ", " ", " ", " ", " ", " "];

  const getBoard = () => board;
  const reset = () => {
    board = [" ", " ", " ", " ", " ", " ", " ", " ", " "];
  };
  const setCell = (index, marker) => {
    if (board[index] === " ") {
      board[index] = marker;
      return true;
    }
    return false;
  };
  const isFull = () => board.every(cell => cell !== " ");
  const print = () => {
    console.clear();
    console.log(`
     ${board[0]} | ${board[1]} | ${board[2]}
    ---+---+---git 
     ${board[3]} | ${board[4]} | ${board[5]}
    ---+---+---
     ${board[6]} | ${board[7]} | ${board[8]}
    `);
  };

  return { getBoard, reset, setCell, isFull, print };
})();

const GameController = (() => {
  const player1 = Player("Player X", "X");
  const player2 = Player("Player O", "O");
  let currentPlayer = player1;

  const winningCombos = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];

  const switchPlayer = () => {
    currentPlayer = currentPlayer === player1 ? player2 : player1;
  };
  const getCurrentPlayer = () => currentPlayer;
  const checkWinner = () => {
    const board = Gameboard.getBoard();
    for (const combo of winningCombos) {
      const [a, b, c] = combo;
      if (board[a] !== " " && board[a] === board[b] && board[a] === board[c]) {
        return board[a];
      }
    }
    return null;
  };
  const playRound = (position) => {
    if (Gameboard.setCell(position, currentPlayer.marker)) {
      const winner = checkWinner();
      if (winner) {
        Gameboard.print();
        alert(` ${currentPlayer.name} wins!`);
        return true;
      }
      if (Gameboard.isFull()) {
        Gameboard.print();
        alert("It's a draw!");
        return true;
      }
      switchPlayer();
    } else {
      alert("Invalid move.");
    }
    return false;
  };

  return { getCurrentPlayer, playRound };
})();

function playGame() {
  Gameboard.reset();
  while (true) {
    Gameboard.print();
    const input = prompt(`${GameController.getCurrentPlayer().name}, enter position (1-9):\n\n1|2|3\n4|5|6\n7|8|9`);
    if (input === null) {
      alert("Game cancelled.");
      return;
    }
    const pos = parseInt(input, 10) - 1;
    if (Number.isNaN(pos) || pos < 0 || pos > 8) {
      alert("Please enter a number 1-9.");
      continue;
    }
    const gameOver = GameController.playRound(pos);
    if (gameOver) return;
  }
}

playGame();
