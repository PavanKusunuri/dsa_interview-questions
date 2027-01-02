function minScore(grid) {
  const rows = grid.map(() => 0);
  const cols = grid[0].map(() => 0);
  const result = grid.map((row) => row.map(() => 0));
  const cells = grid.flatMap((row, r) => row.map((v, c) => [v, r, c])).sort((a, b) => a[0] - b[0]);
  for (const [, r, c] of cells) result[r][c] = rows[r] = cols[c] = 1 + Math.max(rows[r], cols[c]);
  return result;
}

module.exports = { minScore };
