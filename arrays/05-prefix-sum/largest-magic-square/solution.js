function largestMagicSquare(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const prefix = (line) => {
    const result = [0];
    for (const x of line) result.push(result[result.length - 1] + x);
    return result;
  };
  const row = grid.map(prefix);
  const col = grid[0].map((_, c) => prefix(grid.map((r) => r[c])));
  const magic = (r, c, k) => {
    let want = 0;
    let other = 0;
    for (let i = 0; i < k; i++) {
      want += grid[r + i][c + i];
      other += grid[r + i][c + k - 1 - i];
    }
    if (want !== other) return false;
    for (let i = 0; i < k; i++) {
      if (row[r + i][c + k] - row[r + i][c] !== want) return false;
      if (col[c + i][r + k] - col[c + i][r] !== want) return false;
    }
    return true;
  };
  for (let k = Math.min(rows, cols); k > 1; k--) {
    for (let r = 0; r + k <= rows; r++) {
      for (let c = 0; c + k <= cols; c++) if (magic(r, c, k)) return k;
    }
  }
  return 1;
}

module.exports = { largestMagicSquare };
