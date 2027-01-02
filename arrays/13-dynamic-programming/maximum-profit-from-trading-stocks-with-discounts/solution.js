function maxProfit(n, present, future, hierarchy, budget) {
  const reports = Array.from({ length: n }, () => []);
  for (const [boss, employee] of hierarchy) reports[boss - 1].push(employee - 1);
  const merge = (a, b) =>
    a.map((_, total) => {
      let best = -Infinity;
      for (let i = 0; i <= total; i++) best = Math.max(best, a[i] + b[total - i]);
      return best;
    });
  const solve = (node) => {
    let skipped = new Array(budget + 1).fill(0);
    let bought = new Array(budget + 1).fill(0);
    for (const child of reports[node]) {
      const [without, withBoss] = solve(child);
      skipped = merge(skipped, without);
      bought = merge(bought, withBoss);
    }
    return [present[node], present[node] >> 1].map((price) => {
      const gain = future[node] - price;
      return skipped.map((value, b) => (b >= price ? Math.max(value, bought[b - price] + gain) : value));
    });
  };
  return solve(0)[0][budget];
}

module.exports = { maxProfit };
