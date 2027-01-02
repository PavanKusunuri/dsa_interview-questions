function minCost(houses, cost, m, n, target) {
  let states = new Map([[0, 0]]); // blocks * 32 + colour -> cheapest
  for (let i = 0; i < m; i++) {
    const choices = houses[i] ? [[houses[i], 0]] : cost[i].map((price, c) => [c + 1, price]);
    const following = new Map();
    for (const [key, total] of states) {
      const blocks = key >> 5;
      const last = key & 31;
      for (const [colour, price] of choices) {
        const count = blocks + (colour !== last ? 1 : 0);
        if (count > target) continue;
        const next = count * 32 + colour;
        if (total + price < (following.get(next) ?? Infinity)) following.set(next, total + price);
      }
    }
    states = following;
  }
  let best = Infinity;
  for (const [key, total] of states) if (key >> 5 === target) best = Math.min(best, total);
  return best === Infinity ? -1 : best;
}

module.exports = { minCost };
