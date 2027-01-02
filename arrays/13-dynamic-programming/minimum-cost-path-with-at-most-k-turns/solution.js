function minCost(grid, k) {
  const m = grid.length;
  const n = grid[0].length;
  if (m === 1 && n === 1) return grid[0][0];
  const moves = [[0, 1], [1, 0], [0, -1], [-1, 0]];
  let previous = null;
  for (let turns = 0; turns <= k; turns++) {
    previous = moves.map(([dr, dc], d) => {
      const cost = previous ? previous[d].map((row) => [...row]) : grid.map((row) => row.map(() => Infinity));
      for (let i = 0; i < m; i++) {
        const r = dr < 0 ? m - 1 - i : i;
        for (let j = 0; j < n; j++) {
          const c = dc < 0 ? n - 1 - j : j;
          const a = r - dr;
          const b = c - dc;
          if (a < 0 || a >= m || b < 0 || b >= n) continue;
          let best = cost[a][b];
          if (a === 0 && b === 0) best = Math.min(best, grid[0][0]);
          if (previous) for (let e = 0; e < 4; e++) if (e !== d) best = Math.min(best, previous[e][a][b]);
          cost[r][c] = Math.min(cost[r][c], best + grid[r][c]);
        }
      }
      return cost;
    });
  }
  const answer = Math.min(...previous.map((cost) => cost[m - 1][n - 1]));
  return answer < Infinity ? answer : -1;
}

module.exports = { minCost };
