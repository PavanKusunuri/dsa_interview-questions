function minAreaRect(points) {
  const have = new Set(points.map(([x, y]) => x * 100000 + y));
  let best = Infinity;
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const [x1, y1] = points[i];
      const [x2, y2] = points[j];
      if (x1 !== x2 && y1 !== y2 && have.has(x1 * 100000 + y2) && have.has(x2 * 100000 + y1)) {
        best = Math.min(best, Math.abs((x2 - x1) * (y2 - y1)));
      }
    }
  }
  return best === Infinity ? 0 : best;
}

module.exports = { minAreaRect };
