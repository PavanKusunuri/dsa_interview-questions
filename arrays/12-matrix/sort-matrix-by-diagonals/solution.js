function sortMatrix(grid) {
  const n = grid.length;
  const result = grid.map((row) => [...row]);
  for (let d = 1 - n; d < n; d++) {
    const cells = [];
    for (let r = 0; r < n; r++) if (r - d >= 0 && r - d < n) cells.push([r, r - d]);
    const values = cells.map(([r, c]) => grid[r][c]).sort((a, b) => (d >= 0 ? b - a : a - b));
    cells.forEach(([r, c], i) => (result[r][c] = values[i]));
  }
  return result;
}

module.exports = { sortMatrix };
