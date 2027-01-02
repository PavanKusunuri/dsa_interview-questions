function numberOfBoomerangs(points) {
  let total = 0;
  for (const [x1, y1] of points) {
    const groups = new Map();
    for (const [x2, y2] of points) {
      const d = (x1 - x2) ** 2 + (y1 - y2) ** 2;
      const m = groups.get(d) ?? 0;
      total += 2 * m;
      groups.set(d, m + 1);
    }
  }
  return total;
}

module.exports = { numberOfBoomerangs };
