function checkValidGrid(grid) {
  if (grid[0][0] !== 0) return false;
  const cells = [];
  grid.forEach((row, r) => row.forEach((v, c) => (cells[v] = [r, c])));
  return cells.slice(1).every(([r, c], i) => Math.abs((r - cells[i][0]) * (c - cells[i][1])) === 2);
}

module.exports = { checkValidGrid };
