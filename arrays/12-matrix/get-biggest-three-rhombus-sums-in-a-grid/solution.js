function getBiggestThree(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const sums = new Set();
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      sums.add(grid[r][c]);
      for (let s = 1; r + 2 * s < rows && c - s >= 0 && c + s < cols; s++) {
        let total = 0;
        for (let k = 0; k < s; k++) {
          total += grid[r + k][c + k] + grid[r + s + k][c + s - k];
          total += grid[r + 2 * s - k][c - k] + grid[r + s - k][c - s + k];
        }
        sums.add(total);
      }
    }
  }
  return [...sums].sort((a, b) => b - a).slice(0, 3);
}

module.exports = { getBiggestThree };
