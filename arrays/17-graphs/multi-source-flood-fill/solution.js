function colorGrid(n, m, sources) {
  const grid = Array.from({ length: n }, () => new Array(m).fill(0));
  const queue = [...sources].sort((a, b) => b[2] - a[2]).map(([r, c, colour]) => {
    grid[r][c] = colour;
    return [r, c];
  });
  for (const [r, c] of queue) {
    for (const [a, b] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
      if (a < 0 || a >= n || b < 0 || b >= m || grid[a][b]) continue;
      grid[a][b] = grid[r][c];
      queue.push([a, b]);
    }
  }
  return grid;
}

module.exports = { colorGrid };
