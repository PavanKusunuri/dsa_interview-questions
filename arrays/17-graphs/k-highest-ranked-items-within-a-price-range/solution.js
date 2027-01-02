function highestRankedKItems(grid, pricing, start, k) {
  const cols = grid[0].length;
  const [low, high] = pricing;
  const queue = [[start[0], start[1], 0]];
  const seen = new Set([start[0] * cols + start[1]]);
  const found = [];
  for (const [r, c, d] of queue) {
    if (grid[r][c] >= low && grid[r][c] <= high) found.push([d, grid[r][c], r, c]);
    for (const [i, j] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
      if (grid[i]?.[j] && !seen.has(i * cols + j)) {
        seen.add(i * cols + j);
        queue.push([i, j, d + 1]);
      }
    }
  }
  found.sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2] || a[3] - b[3]);
  return found.slice(0, k).map(([, , r, c]) => [r, c]);
}

module.exports = { highestRankedKItems };
