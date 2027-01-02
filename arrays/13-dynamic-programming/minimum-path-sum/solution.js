function minPathSum(grid) {
  const row = new Array(grid[0].length).fill(Infinity);
  row[0] = 0;
  for (const line of grid) {
    line.forEach((x, c) => (row[c] = x + (c ? Math.min(row[c], row[c - 1]) : row[c])));
  }
  return row[row.length - 1];
}

module.exports = { minPathSum };
