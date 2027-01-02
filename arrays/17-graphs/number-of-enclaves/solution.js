function numEnclaves(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const stack = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) if (r === 0 || c === 0 || r === rows - 1 || c === cols - 1) stack.push([r, c]);
  }
  while (stack.length) {
    const [r, c] = stack.pop();
    if (!grid[r]?.[c]) continue;
    grid[r][c] = 0;
    stack.push([r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]);
  }
  return grid.flat().reduce((a, b) => a + b, 0);
}

module.exports = { numEnclaves };
