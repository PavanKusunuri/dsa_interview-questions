function gameOfLife(board) {
  const rows = board.length;
  const cols = board[0].length;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      let live = -(board[r][c] & 1);
      for (let x = Math.max(r - 1, 0); x < Math.min(r + 2, rows); x++) {
        for (let y = Math.max(c - 1, 0); y < Math.min(c + 2, cols); y++) live += board[x][y] & 1;
      }
      if (live === 3 || (live === 2 && board[r][c] & 1)) board[r][c] |= 2;
    }
  }
  for (const row of board) for (let c = 0; c < cols; c++) row[c] >>= 1;
}

module.exports = { gameOfLife };
