function sumRemoteness(grid) {
  const n = grid[0].length;
  const seen = new Set();
  const parts = [];
  grid.forEach((row, r) =>
    row.forEach((v, c) => {
      if (v === -1 || seen.has(r * n + c)) return;
      seen.add(r * n + c);
      const cells = [[r, c]];
      let sum = 0;
      for (const [x, y] of cells) {
        sum += grid[x][y];
        for (const [a, b] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) {
          const value = grid[a]?.[b];
          if (value === undefined || value === -1 || seen.has(a * n + b)) continue;
          seen.add(a * n + b);
          cells.push([a, b]);
        }
      }
      parts.push([cells.length, sum]);
    }),
  );
  const total = parts.reduce((a, [, s]) => a + s, 0);
  return parts.reduce((a, [size, s]) => a + size * (total - s), 0);
}

module.exports = { sumRemoteness };
