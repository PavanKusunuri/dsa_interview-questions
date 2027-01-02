function findSafeWalk(grid, health) {
  const m = grid.length;
  const n = grid[0].length;
  const cost = grid.map((row) => row.map(() => Infinity));
  cost[0][0] = grid[0][0];
  let level = [[0, 0]];
  while (level.length) {
    const next = [];
    for (const [r, c] of level) {
      for (const [x, y] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
        if (x < 0 || x >= m || y < 0 || y >= n || cost[r][c] + grid[x][y] >= cost[x][y]) continue;
        cost[x][y] = cost[r][c] + grid[x][y];
        (grid[x][y] ? next : level).push([x, y]);
      }
    }
    level = next;
  }
  return cost[m - 1][n - 1] < health;
}

module.exports = { findSafeWalk };
