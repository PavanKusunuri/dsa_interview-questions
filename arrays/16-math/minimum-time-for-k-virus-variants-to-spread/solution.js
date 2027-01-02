function minDayKVariants(points, k) {
  let best = Infinity;
  for (let x = 1; x <= 100; x++) {
    for (let y = 1; y <= 100; y++) {
      const distances = points.map(([a, b]) => Math.abs(x - a) + Math.abs(y - b)).sort((p, q) => p - q);
      best = Math.min(best, distances[k - 1]);
    }
  }
  return best;
}

module.exports = { minDayKVariants };
