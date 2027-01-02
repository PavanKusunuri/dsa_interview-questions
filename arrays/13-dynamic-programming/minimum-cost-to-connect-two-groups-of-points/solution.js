function connectTwoGroups(cost) {
  const n = cost[0].length;
  const cheapest = cost[0].map((_, j) => Math.min(...cost.map((row) => row[j])));
  let best = Array.from({ length: 1 << n }, (_, mask) =>
    cheapest.reduce((sum, c, j) => sum + ((mask >> j) & 1 ? 0 : c), 0)
  );
  for (let i = cost.length - 1; i >= 0; i--) {
    best = best.map((_, mask) => {
      let value = Infinity;
      for (let j = 0; j < n; j++) value = Math.min(value, cost[i][j] + best[mask | (1 << j)]);
      return value;
    });
  }
  return best[0];
}

module.exports = { connectTwoGroups };
