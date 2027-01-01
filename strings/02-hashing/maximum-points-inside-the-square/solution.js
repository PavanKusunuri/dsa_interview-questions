function maxPointsInsideSquare(points, s) {
  const closest = new Map();
  let limit = Infinity;
  points.forEach(([x, y], i) => {
    const d = Math.max(Math.abs(x), Math.abs(y));
    const tag = s[i];
    if (!closest.has(tag)) closest.set(tag, d);
    else {
      limit = Math.min(limit, Math.max(closest.get(tag), d));
      closest.set(tag, Math.min(closest.get(tag), d));
    }
  });
  return [...closest.values()].filter((d) => d < limit).length;
}

module.exports = { maxPointsInsideSquare };
