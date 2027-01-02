function minCost(basket1, basket2) {
  const balance = new Map();
  for (const x of basket1) balance.set(x, (balance.get(x) ?? 0) + 1);
  for (const x of basket2) balance.set(x, (balance.get(x) ?? 0) - 1);
  const smallest = [...basket1, ...basket2].reduce((a, b) => Math.min(a, b));
  const surplus = [];
  for (const [value, count] of balance) {
    if (count % 2) return -1;
    for (let i = 0; i < Math.abs(count) / 2; i++) surplus.push(value);
  }
  surplus.sort((a, b) => a - b);
  return surplus.slice(0, surplus.length / 2).reduce((total, v) => total + Math.min(v, 2 * smallest), 0);
}

module.exports = { minCost };
