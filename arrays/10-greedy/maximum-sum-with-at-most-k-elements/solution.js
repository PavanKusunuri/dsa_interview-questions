function maxSum(grid, limits, k) {
  const pool = grid.flatMap((row, i) => [...row].sort((a, b) => b - a).slice(0, limits[i]));
  return pool.sort((a, b) => b - a).slice(0, k).reduce((a, b) => a + b, 0);
}

module.exports = { maxSum };
