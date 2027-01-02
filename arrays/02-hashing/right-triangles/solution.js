function numberOfRightTriangles(grid) {
  const rows = grid.map((row) => row.reduce((a, b) => a + b, 0));
  const cols = grid[0].map((_, c) => grid.reduce((a, row) => a + row[c], 0));
  let total = 0;
  grid.forEach((row, r) => row.forEach((v, c) => v && (total += (rows[r] - 1) * (cols[c] - 1))));
  return total;
}

module.exports = { numberOfRightTriangles };
