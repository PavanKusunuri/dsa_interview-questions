function minFlips(grid) {
  const m = grid.length;
  const n = grid[0].length;
  let total = 0;
  for (let r = 0; r < m >> 1; r++) {
    for (let c = 0; c < n >> 1; c++) {
      const ones = grid[r][c] + grid[r][n - 1 - c] + grid[m - 1 - r][c] + grid[m - 1 - r][n - 1 - c];
      total += Math.min(ones, 4 - ones);
    }
  }
  let different = 0;
  let doubles = 0;
  const pair = (a, b) => {
    if (a !== b) different++;
    else if (a) doubles++;
  };
  if (m % 2) for (let c = 0; c < n >> 1; c++) pair(grid[m >> 1][c], grid[m >> 1][n - 1 - c]);
  if (n % 2) for (let r = 0; r < m >> 1; r++) pair(grid[r][n >> 1], grid[m - 1 - r][n >> 1]);
  total += different;
  if (doubles % 2 && !different) total += 2;
  if (m % 2 && n % 2) total += grid[m >> 1][n >> 1];
  return total;
}

module.exports = { minFlips };
