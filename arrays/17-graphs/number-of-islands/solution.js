function numIslands(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const seen = new Set();
  let count = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] !== '1' || seen.has(r * cols + c)) continue;
      count++;
      const stack = [[r, c]];
      seen.add(r * cols + c);
      while (stack.length) {
        const [x, y] = stack.pop();
        for (const [i, j] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) {
          if (i >= 0 && i < rows && j >= 0 && j < cols && grid[i][j] === '1' && !seen.has(i * cols + j)) {
            seen.add(i * cols + j);
            stack.push([i, j]);
          }
        }
      }
    }
  }
  return count;
}

module.exports = { numIslands };
