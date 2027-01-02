function maxPoints(points) {
  let best = [...points[0]];
  const n = best.length;
  for (let r = 1; r < points.length; r++) {
    for (let c = 1; c < n; c++) best[c] = Math.max(best[c], best[c - 1] - 1);
    for (let c = n - 2; c >= 0; c--) best[c] = Math.max(best[c], best[c + 1] - 1);
    best = best.map((b, c) => b + points[r][c]);
  }
  return best.reduce((a, b) => Math.max(a, b));
}

module.exports = { maxPoints };
