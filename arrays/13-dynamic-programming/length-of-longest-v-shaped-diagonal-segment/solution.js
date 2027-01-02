function lenOfVDiagonal(grid) {
  const n = grid.length;
  const m = grid[0].length;
  const steps = [[1, 1], [1, -1], [-1, -1], [-1, 1]];
  const memo = new Int32Array(n * m * 8).fill(-1);
  const walk = (r, c, d, turned) => {
    const key = (r * m + c) * 8 + d * 2 + turned;
    if (memo[key] >= 0) return memo[key];
    const expect = 2 - grid[r][c];
    let best = 0;
    for (const nd of turned ? [d] : [d, (d + 1) % 4]) {
      const x = r + steps[nd][0];
      const y = c + steps[nd][1];
      if (x >= 0 && x < n && y >= 0 && y < m && grid[x][y] === expect) {
        best = Math.max(best, 1 + walk(x, y, nd, turned || nd !== d ? 1 : 0));
      }
    }
    return (memo[key] = best);
  };
  let best = 0;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < m; c++) {
      if (grid[r][c] !== 1) continue;
      best = Math.max(best, 1);
      steps.forEach(([dr, dc], d) => {
        const x = r + dr;
        const y = c + dc;
        if (x >= 0 && x < n && y >= 0 && y < m && grid[x][y] === 2) best = Math.max(best, 2 + walk(x, y, d, 0));
      });
    }
  }
  return best;
}

module.exports = { lenOfVDiagonal };
