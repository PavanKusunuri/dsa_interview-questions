function minimumSum(grid) {
  const solve = (g) => {
    const rows = g.length;
    const cols = g[0].length;
    const box = (r1, r2, c1, c2) => {
      let top = Infinity;
      let bottom = -1;
      let left = Infinity;
      let right = -1;
      for (let r = r1; r < r2; r++) {
        for (let c = c1; c < c2; c++) {
          if (!g[r][c]) continue;
          top = Math.min(top, r);
          bottom = r;
          left = Math.min(left, c);
          right = Math.max(right, c);
        }
      }
      return bottom < 0 ? Infinity : (bottom - top + 1) * (right - left + 1);
    };
    let best = Infinity;
    for (let i = 1; i < rows; i++) {
      const top = box(0, i, 0, cols);
      const bottom = box(i, rows, 0, cols);
      for (let j = 1; j < cols; j++) {
        best = Math.min(best, top + box(i, rows, 0, j) + box(i, rows, j, cols));
        best = Math.min(best, bottom + box(0, i, 0, j) + box(0, i, j, cols));
      }
      for (let j = i + 1; j < rows; j++) best = Math.min(best, top + box(i, j, 0, cols) + box(j, rows, 0, cols));
    }
    return best;
  };
  return Math.min(solve(grid), solve(grid[0].map((_, c) => grid.map((row) => row[c]))));
}

module.exports = { minimumSum };
