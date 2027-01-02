function minimumLines(points) {
  const n = points.length;
  const lines = points.map(([ax, ay]) =>
    points.map(([bx, by]) =>
      points.reduce((mask, [x, y], k) => ((bx - ax) * (y - ay) === (by - ay) * (x - ax) ? mask | (1 << k) : mask), 0),
    ),
  );
  const best = new Array(1 << n).fill(Infinity);
  best[0] = 0;
  for (let mask = 1; mask < 1 << n; mask++) {
    const i = 31 - Math.clz32(mask & -mask);
    if (!(mask & (mask - 1))) best[mask] = 1;
    for (let j = i + 1; j < n; j++) {
      if ((mask >> j) & 1) best[mask] = Math.min(best[mask], 1 + best[mask & ~lines[i][j]]);
    }
  }
  return best[(1 << n) - 1];
}

module.exports = { minimumLines };
