function shortestPathBinaryMatrix(grid) {
  const n = grid.length;
  if (grid[0][0] || grid[n - 1][n - 1]) return -1;
  const queue = [[0, 0, 1]];
  const seen = new Set([0]);
  for (const [r, c, length] of queue) {
    if (r === n - 1 && c === n - 1) return length;
    for (let i = Math.max(r - 1, 0); i < Math.min(r + 2, n); i++) {
      for (let j = Math.max(c - 1, 0); j < Math.min(c + 2, n); j++) {
        if (!grid[i][j] && !seen.has(i * n + j)) {
          seen.add(i * n + j);
          queue.push([i, j, length + 1]);
        }
      }
    }
  }
  return -1;
}

module.exports = { shortestPathBinaryMatrix };
