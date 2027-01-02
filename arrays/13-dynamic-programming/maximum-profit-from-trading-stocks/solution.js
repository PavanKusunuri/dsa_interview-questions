function maximumProfit(present, future, budget) {
  const best = new Array(budget + 1).fill(0);
  present.forEach((cost, i) => {
    const gain = future[i] - cost;
    if (gain <= 0) return;
    for (let money = budget; money >= cost; money--) best[money] = Math.max(best[money], best[money - cost] + gain);
  });
  return best[budget];
}

module.exports = { maximumProfit };
