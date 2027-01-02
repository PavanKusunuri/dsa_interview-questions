function minPathCost(grid, moveCost) {
  let best = [...grid[0]];
  for (let r = 1; r < grid.length; r++) {
    best = grid[r].map((value, c) => value + Math.min(...best.map((b, j) => b + moveCost[grid[r - 1][j]][c])));
  }
  return Math.min(...best);
}

module.exports = { minPathCost };
