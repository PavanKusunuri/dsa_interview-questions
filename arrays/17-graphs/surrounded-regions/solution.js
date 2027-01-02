function solve(board) {
  const rows = board.length;
  const cols = board[0].length;
  const stack = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) if (r === 0 || c === 0 || r === rows - 1 || c === cols - 1) stack.push([r, c]);
  }
  while (stack.length) {
    const [r, c] = stack.pop();
    if (board[r]?.[c] !== 'O') continue;
    board[r][c] = 'S';
    stack.push([r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]);
  }
  for (const row of board) row.forEach((v, c) => (row[c] = v === 'S' ? 'O' : 'X'));
}

module.exports = { solve };
