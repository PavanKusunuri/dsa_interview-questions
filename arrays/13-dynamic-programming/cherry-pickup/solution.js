function cherryPickup(grid) {
  const n = grid.length;
  let best = Array.from({ length: n }, () => new Array(n).fill(-Infinity));
  best[0][0] = grid[0][0];
  for (let t = 1; t <= 2 * n - 2; t++) {
    const next = Array.from({ length: n }, () => new Array(n).fill(-Infinity));
    for (let a = Math.max(0, t - n + 1); a <= Math.min(n - 1, t); a++) {
      for (let b = Math.max(0, t - n + 1); b <= Math.min(n - 1, t); b++) {
        if (grid[a][t - a] < 0 || grid[b][t - b] < 0) continue;
        let previous = -Infinity;
        for (const i of [a, a - 1]) {
          for (const j of [b, b - 1]) {
            if (i >= 0 && j >= 0) previous = Math.max(previous, best[i][j]);
          }
        }
        next[a][b] = previous + grid[a][t - a] + (a === b ? 0 : grid[b][t - b]);
      }
    }
    best = next;
  }
  return Math.max(0, best[n - 1][n - 1]);
}

module.exports = { cherryPickup };
