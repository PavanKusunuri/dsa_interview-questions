function countIslands(grid, k) {
  const m = grid.length;
  const n = grid[0].length;
  const seen = grid.map((row) => row.map(() => false));
  let count = 0;
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (!grid[r][c] || seen[r][c]) continue;
      seen[r][c] = true;
      const stack = [[r, c]];
      let total = 0;
      while (stack.length) {
        const [x, y] = stack.pop();
        total += grid[x][y];
        for (const [a, b] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) {
          if (a < 0 || a >= m || b < 0 || b >= n || !grid[a][b] || seen[a][b]) continue;
          seen[a][b] = true;
          stack.push([a, b]);
        }
      }
      if (total % k === 0) count++;
    }
  }
  return count;
}

module.exports = { countIslands };
