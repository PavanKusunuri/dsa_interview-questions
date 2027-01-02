function maxScore(grid) {
  const rowsWith = new Map();
  grid.forEach((row, r) =>
    row.forEach((v) => {
      if (!rowsWith.has(v)) rowsWith.set(v, new Set());
      rowsWith.get(v).add(r);
    }),
  );
  let best = new Map([[0, 0]]);
  for (const [v, rows] of rowsWith) {
    const grown = new Map(best);
    for (const [mask, total] of best) {
      for (const r of rows) {
        if ((mask >> r) & 1) continue;
        const key = mask | (1 << r);
        grown.set(key, Math.max(grown.get(key) ?? 0, total + v));
      }
    }
    best = grown;
  }
  return Math.max(...best.values());
}

module.exports = { maxScore };
