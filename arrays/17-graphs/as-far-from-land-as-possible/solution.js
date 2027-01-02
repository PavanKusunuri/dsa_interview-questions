function maxDistance(grid) {
  const n = grid.length;
  let frontier = [];
  grid.forEach((row, r) => row.forEach((v, c) => v && frontier.push([r, c])));
  if (!frontier.length || frontier.length === n * n) return -1;
  const seen = new Set(frontier.map(([r, c]) => r * n + c));
  let steps = -1;
  while (frontier.length) {
    steps++;
    const following = [];
    for (const [r, c] of frontier) {
      for (const [i, j] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
        if (i >= 0 && i < n && j >= 0 && j < n && !seen.has(i * n + j)) {
          seen.add(i * n + j);
          following.push([i, j]);
        }
      }
    }
    frontier = following;
  }
  return steps;
}

module.exports = { maxDistance };
