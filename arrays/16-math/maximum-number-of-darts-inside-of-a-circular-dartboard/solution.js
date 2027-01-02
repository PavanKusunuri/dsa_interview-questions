function numPoints(darts, r) {
  let best = 1;
  for (let i = 0; i < darts.length; i++) {
    for (let j = i + 1; j < darts.length; j++) {
      const [ax, ay] = darts[i];
      const [bx, by] = darts[j];
      const dx = bx - ax;
      const dy = by - ay;
      const d = Math.hypot(dx, dy);
      if (d > 2 * r) continue;
      const height = Math.sqrt(Math.max(0, r * r - (d * d) / 4));
      for (const side of [1, -1]) {
        const cx = (ax + bx) / 2 - (side * height * dy) / d;
        const cy = (ay + by) / 2 + (side * height * dx) / d;
        const inside = darts.filter(([x, y]) => (x - cx) ** 2 + (y - cy) ** 2 <= r * r + 1e-5).length;
        best = Math.max(best, inside);
      }
    }
  }
  return best;
}

module.exports = { numPoints };
