function minCost(n, cost) {
  const states = [[0, 1], [0, 2], [1, 0], [1, 2], [2, 0], [2, 1]];
  let best = states.map(() => 0);
  for (let i = 0; i < n / 2; i++) {
    best = states.map(([a, b]) => {
      let previous = Infinity;
      states.forEach(([x, y], k) => {
        if (i === 0 || (x !== a && y !== b)) previous = Math.min(previous, best[k]);
      });
      return cost[i][a] + cost[n - 1 - i][b] + previous;
    });
  }
  return Math.min(...best);
}

module.exports = { minCost };
