function numDistinctIslands2(grid) {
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
      const variants = [];
      for (const swap of [false, true]) {
        for (const sx of [1, -1]) {
          for (const sy of [1, -1]) {
            const shape = cells.map(([x, y]) => (swap ? [y * sx, x * sy] : [x * sx, y * sy]));
            shape.sort((p, q) => p[0] - q[0] || p[1] - q[1]);
            const [lowX, lowY] = shape[0];
            variants.push(shape.map(([x, y]) => `${x - lowX},${y - lowY}`).join(';'));
          }
        }
      }
      shapes.add(variants.sort()[0]);
    }),
  );
  return shapes.size;
}

module.exports = { numDistinctIslands2 };
