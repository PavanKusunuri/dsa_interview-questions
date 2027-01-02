function maxRectangleArea(points) {
  const have = new Set(points.map(String));
  let best = -1;
  for (const [a, b] of points) {
    for (const [c, d] of points) {
      if (a >= c || b >= d || !have.has(`${a},${d}`) || !have.has(`${c},${b}`)) continue;
      const touching = points.filter(([x, y]) => a <= x && x <= c && b <= y && y <= d).length;
      if (touching === 4) best = Math.max(best, (c - a) * (d - b));
    }
  }
  return best;
}

module.exports = { maxRectangleArea };
