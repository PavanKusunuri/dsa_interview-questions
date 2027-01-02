function minAreaFreeRect(points) {
  const diagonals = new Map();
  let best = Infinity;
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const [x1, y1] = points[i];
      const [x2, y2] = points[j];
      const key = `${x1 + x2},${y1 + y2},${(x1 - x2) ** 2 + (y1 - y2) ** 2}`;
      for (const [ax, ay, bx, by] of diagonals.get(key) ?? []) {
        const side1 = (x1 - ax) ** 2 + (y1 - ay) ** 2;
        const side2 = (x1 - bx) ** 2 + (y1 - by) ** 2;
        best = Math.min(best, Math.sqrt(side1) * Math.sqrt(side2));
      }
      if (!diagonals.has(key)) diagonals.set(key, []);
      diagonals.get(key).push([x1, y1, x2, y2]);
    }
  }
  return best === Infinity ? 0 : best;
}

module.exports = { minAreaFreeRect };
