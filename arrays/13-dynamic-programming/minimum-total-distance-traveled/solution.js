function minimumTotalDistance(robot, factory) {
  const r = [...robot].sort((a, b) => a - b);
  const best = [0, ...r.map(() => Infinity)];
  for (const [position, limit] of [...factory].sort((a, b) => a[0] - b[0])) {
    for (let i = r.length; i > 0; i--) {
      let cost = 0;
      for (let take = 1; take <= Math.min(limit, i); take++) {
        cost += Math.abs(r[i - take] - position);
        best[i] = Math.min(best[i], best[i - take] + cost);
      }
    }
  }
  return best[r.length];
}

module.exports = { minimumTotalDistance };
