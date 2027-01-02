function findColumnWidth(grid) {
  return grid[0].map((_, c) => Math.max(...grid.map((row) => String(row[c]).length)));
}

module.exports = { findColumnWidth };
