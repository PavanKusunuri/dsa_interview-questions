function minFlips(grid) {
  const m = grid.length;
  const n = grid[0].length;
  let rows = 0;
  let cols = 0;
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (c < n >> 1 && grid[r][c] !== grid[r][n - 1 - c]) rows++;
      if (r < m >> 1 && grid[r][c] !== grid[m - 1 - r][c]) cols++;
    }
  }
  return Math.min(rows, cols);
}

module.exports = { minFlips };
