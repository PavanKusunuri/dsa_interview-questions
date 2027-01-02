function numDistinctIslands(grid) {
  const n = grid[0].length;
  const seen = new Set();
  const shapes = new Set();
  grid.forEach((row, r) =>
    row.forEach((v, c) => {
      if (!v || seen.has(r * n + c)) return;
      seen.add(r * n + c);
      const cells = [[r, c]];
      for (const [x, y] of cells) {
        for (const [a, b] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) {
          if (!grid[a]?.[b] || seen.has(a * n + b)) continue;
          seen.add(a * n + b);
          cells.push([a, b]);
        }
      }
      shapes.add(cells.map(([x, y]) => `${x - r},${y - c}`).sort().join(';'));
    }),
  );
  return shapes.size;
}

module.exports = { numDistinctIslands };
