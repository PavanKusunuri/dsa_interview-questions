function minimumObstacles(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const seen = new Uint8Array(rows * cols);
  seen[0] = 1;
  let current = [0];
  for (let removed = 0; current.length; removed++) {
    const following = [];
    while (current.length) {
      const cell = current.pop();
      if (cell === rows * cols - 1) return removed;
      const r = Math.floor(cell / cols);
      const c = cell % cols;
      for (const [i, j] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
        if (i < 0 || i >= rows || j < 0 || j >= cols || seen[i * cols + j]) continue;
        seen[i * cols + j] = 1;
        (grid[i][j] ? following : current).push(i * cols + j);
      }
    }
    current = following;
  }
  return -1;
}

module.exports = { minimumObstacles };
