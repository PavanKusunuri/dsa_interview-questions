function movesToChessboard(board) {
  const n = board.length;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) if (board[0][0] ^ board[r][0] ^ board[0][c] ^ board[r][c]) return -1;
  }
  let total = 0;
  for (const line of [board[0], board.map((row) => row[0])]) {
    const ones = line.reduce((a, b) => a + b, 0);
    if (ones !== Math.floor(n / 2) && ones !== Math.ceil(n / 2)) return -1;
    let wrong = line.filter((v, i) => v !== i % 2).length; // against 0101...
    if (n % 2) {
      if (wrong % 2) wrong = n - wrong;
    } else wrong = Math.min(wrong, n - wrong);
    total += wrong / 2;
  }
  return total;
}

module.exports = { movesToChessboard };
