function matrixScore(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  let total = 0;
  for (let c = 0; c < cols; c++) {
    const same = grid.filter((row) => row[c] === row[0]).length; // ones once the first bit is set
    total += Math.max(same, rows - same) * 2 ** (cols - 1 - c);
  }
  return total;
}

module.exports = { matrixScore };
