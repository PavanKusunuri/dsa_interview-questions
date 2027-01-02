function rotateGrid(grid, k) {
  const rows = grid.length;
  const cols = grid[0].length;
  for (let d = 0; d < Math.min(rows, cols) / 2; d++) {
    const cells = [];
    for (let c = d; c < cols - d - 1; c++) cells.push([d, c]);
    for (let r = d; r < rows - d - 1; r++) cells.push([r, cols - d - 1]);
    for (let c = cols - d - 1; c > d; c--) cells.push([rows - d - 1, c]);
    for (let r = rows - d - 1; r > d; r--) cells.push([r, d]);
    const values = cells.map(([r, c]) => grid[r][c]);
    cells.forEach(([r, c], i) => (grid[r][c] = values[(i + k) % values.length]));
  }
  return grid;
}

module.exports = { rotateGrid };
