function updateBoard(board, click) {
  const [row, col] = click;
  if (board[row][col] === 'M') {
    board[row][col] = 'X';
    return board;
  }
  const stack = [[row, col]];
  while (stack.length) {
    const [r, c] = stack.pop();
    if (board[r][c] !== 'E') continue;
    const near = [];
    for (let i = Math.max(r - 1, 0); i < Math.min(r + 2, board.length); i++) {
      for (let j = Math.max(c - 1, 0); j < Math.min(c + 2, board[0].length); j++) near.push([i, j]);
    }
    const mines = near.filter(([i, j]) => board[i][j] === 'M').length;
    board[r][c] = mines ? String(mines) : 'B';
    if (!mines) stack.push(...near);
  }
  return board;
}

module.exports = { updateBoard };
