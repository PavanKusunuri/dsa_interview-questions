function candyCrush(board) {
  const m = board.length;
  const n = board[0].length;
  for (;;) {
    const crush = [];
    for (let r = 0; r < m; r++) {
      for (let c = 0; c < n; c++) {
        const v = board[r][c];
        if (!v) continue;
        if (board[r][c + 1] === v && board[r][c + 2] === v) crush.push([r, c], [r, c + 1], [r, c + 2]);
        if (board[r + 1]?.[c] === v && board[r + 2]?.[c] === v) crush.push([r, c], [r + 1, c], [r + 2, c]);
      }
    }
    if (!crush.length) return board;
    for (const [r, c] of crush) board[r][c] = 0;
    for (let c = 0; c < n; c++) {
      let write = m - 1;
      for (let r = m - 1; r >= 0; r--) if (board[r][c]) board[write--][c] = board[r][c];
      while (write >= 0) board[write--][c] = 0;
    }
  }
}

module.exports = { candyCrush };
