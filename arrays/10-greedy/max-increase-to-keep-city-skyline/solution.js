function maxIncreaseKeepingSkyline(grid) {
  const rows = grid.map((row) => Math.max(...row));
  const cols = grid[0].map((_, c) => Math.max(...grid.map((row) => row[c])));
  let total = 0;
  grid.forEach((row, r) => row.forEach((v, c) => (total += Math.min(rows[r], cols[c]) - v)));
  return total;
}

module.exports = { maxIncreaseKeepingSkyline };
