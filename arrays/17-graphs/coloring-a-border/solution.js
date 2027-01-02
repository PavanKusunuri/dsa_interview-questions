function colorBorder(grid, row, col, color) {
  const cols = grid[0].length;
  const old = grid[row][col];
  const region = new Set([row * cols + col]);
  const stack = [[row, col]];
  const border = [];
  while (stack.length) {
    const [r, c] = stack.pop();
    let inside = 0;
    for (const [i, j] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
      if (grid[i]?.[j] !== old) continue;
      inside++;
      if (!region.has(i * cols + j)) {
        region.add(i * cols + j);
        stack.push([i, j]);
      }
    }
    if (inside < 4) border.push([r, c]);
  }
  for (const [r, c] of border) grid[r][c] = color;
  return grid;
}

module.exports = { colorBorder };
