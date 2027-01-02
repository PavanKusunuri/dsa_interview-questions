function largestIsland(grid) {
  const n = grid.length;
  const around = (r, c) =>
    [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]].filter(([i, j]) => i >= 0 && i < n && j >= 0 && j < n);
  const sizes = [0, 0];
  let best = 0;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (grid[r][c] !== 1) continue;
      const label = sizes.length;
      grid[r][c] = label;
      const stack = [[r, c]];
      let size = 0;
      while (stack.length) {
        size++;
        for (const [i, j] of around(...stack.pop())) {
          if (grid[i][j] === 1) {
            grid[i][j] = label;
            stack.push([i, j]);
          }
        }
      }
      sizes.push(size);
      best = Math.max(best, size);
    }
  }
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (grid[r][c]) continue;
      const near = new Set(around(r, c).map(([i, j]) => grid[i][j]));
      best = Math.max(best, [...near].reduce((total, k) => total + sizes[k], 1));
    }
  }
  return best;
}

module.exports = { largestIsland };
