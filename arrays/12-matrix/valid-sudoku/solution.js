function isValidSudoku(board) {
  const seen = new Set();
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const value = board[r][c];
      if (value === '.') continue;
      const keys = [`r${r}:${value}`, `c${c}:${value}`, `b${Math.floor(r / 3)}${Math.floor(c / 3)}:${value}`];
      if (keys.some((k) => seen.has(k))) return false;
      keys.forEach((k) => seen.add(k));
    }
  }
  return true;
}

module.exports = { isValidSudoku };
