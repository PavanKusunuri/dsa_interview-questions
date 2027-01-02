function shortestBridge(grid) {
  const n = grid.length;
  const around = (r, c) =>
    [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]].filter(([i, j]) => i >= 0 && i < n && j >= 0 && j < n);
  const first = grid.flat().indexOf(1);
  const island = new Set([first]);
  const stack = [first];
  while (stack.length) {
    const key = stack.pop();
    for (const [i, j] of around(Math.floor(key / n), key % n)) {
      if (grid[i][j] && !island.has(i * n + j)) {
        island.add(i * n + j);
        stack.push(i * n + j);
      }
    }
  }
  let frontier = [...island];
  for (let steps = 0; ; steps++) {
    const following = [];
    for (const key of frontier) {
      for (const [i, j] of around(Math.floor(key / n), key % n)) {
        if (island.has(i * n + j)) continue;
        if (grid[i][j]) return steps;
        island.add(i * n + j);
        following.push(i * n + j);
      }
    }
    frontier = following;
  }
}

module.exports = { shortestBridge };
