function shortestPath(grid, k) {
  const rows = grid.length;
  const cols = grid[0].length;
  if (k >= rows + cols - 2) return rows + cols - 2;
  const left = new Array(rows * cols).fill(-1);
  left[0] = k;
  let frontier = [[0, 0, k]];
  for (let steps = 0; frontier.length; steps++) {
    const following = [];
    for (const [r, c, spare] of frontier) {
      if (r === rows - 1 && c === cols - 1) return steps;
      for (const [i, j] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
        if (i < 0 || i >= rows || j < 0 || j >= cols) continue;
        const rest = spare - grid[i][j];
        if (rest > left[i * cols + j]) {
          left[i * cols + j] = rest;
          following.push([i, j, rest]);
        }
      }
    }
    frontier = following;
  }
  return -1;
}

module.exports = { shortestPath };
