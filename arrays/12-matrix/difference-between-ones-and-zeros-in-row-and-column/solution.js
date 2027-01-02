function onesMinusZeros(grid) {
  const balance = (line) => 2 * line.reduce((a, b) => a + b, 0) - line.length;
  const rows = grid.map(balance);
  const cols = grid[0].map((_, c) => balance(grid.map((row) => row[c])));
  return rows.map((r) => cols.map((c) => r + c));
}

module.exports = { onesMinusZeros };
