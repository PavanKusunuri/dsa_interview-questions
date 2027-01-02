function maxSum(grid) {
  let best = 0;
  for (let r = 0; r + 2 < grid.length; r++) {
    for (let c = 0; c + 2 < grid[0].length; c++) {
      let sum = grid[r + 1][c + 1];
      for (let k = c; k < c + 3; k++) sum += grid[r][k] + grid[r + 2][k];
      best = Math.max(best, sum);
    }
  }
  return best;
}

module.exports = { maxSum };
