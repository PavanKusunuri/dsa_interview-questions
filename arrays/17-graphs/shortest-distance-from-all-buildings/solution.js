function shortestDistance(grid) {
  const m = grid.length;
  const n = grid[0].length;
  const total = grid.map((row) => row.map(() => 0));
  const reached = grid.map((row) => row.map(() => 0));
  let buildings = 0;
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (grid[r][c] !== 1) continue;
      buildings++;
      const seen = new Set([r * n + c]);
      const queue = [[r, c, 0]];
      for (const [x, y, d] of queue) {
        for (const [a, b] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) {
          if (grid[a]?.[b] !== 0 || seen.has(a * n + b)) continue;
          seen.add(a * n + b);
          total[a][b] += d + 1;
          reached[a][b]++;
          queue.push([a, b, d + 1]);
        }
      }
    }
  }
  let best = Infinity;
  grid.forEach((row, r) =>
    row.forEach((v, c) => {
      if (v === 0 && reached[r][c] === buildings) best = Math.min(best, total[r][c]);
    }),
  );
  return best < Infinity ? best : -1;
}

module.exports = { shortestDistance };
