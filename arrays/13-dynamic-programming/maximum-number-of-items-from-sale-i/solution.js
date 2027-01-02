function maximumSaleItems(items, budget) {
  const count = new Map();
  for (const [f] of items) count.set(f, (count.get(f) ?? 0) + 1);
  const top = Math.max(...count.keys());
  const best = new Array(budget + 1).fill(0);
  for (const [factor, price] of items) {
    let gain = 0;
    for (let m = factor; m <= top; m += factor) gain += count.get(m) ?? 0;
    for (let w = budget; w >= price; w--) best[w] = Math.max(best[w], best[w - price] + gain);
  }
  const cheapest = Math.min(...items.map((item) => item[1]));
  return Math.max(...best.map((value, w) => value + Math.floor((budget - w) / cheapest)));
}

module.exports = { maximumSaleItems };
