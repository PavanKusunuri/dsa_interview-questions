function isReflected(points) {
  let low = Infinity;
  let high = -Infinity;
  for (const [x] of points) {
    low = Math.min(low, x);
    high = Math.max(high, x);
  }
  const seen = new Set(points.map(([x, y]) => `${x},${y}`));
  return points.every(([x, y]) => seen.has(`${low + high - x},${y}`));
}

module.exports = { isReflected };
