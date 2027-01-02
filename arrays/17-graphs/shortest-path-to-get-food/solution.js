function getFood(grid) {
  const n = grid[0].length;
  const r0 = grid.findIndex((row) => row.includes('*'));
  const c0 = grid[r0].indexOf('*');
  const queue = [[r0, c0, 0]];
  const seen = new Set([r0 * n + c0]);
  for (const [r, c, steps] of queue) {
    if (grid[r][c] === '#') return steps;
    for (const [a, b] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
      const cell = grid[a]?.[b];
      if (cell === undefined || cell === 'X' || seen.has(a * n + b)) continue;
      seen.add(a * n + b);
      queue.push([a, b, steps + 1]);
    }
  }
  return -1;
}

module.exports = { getFood };
