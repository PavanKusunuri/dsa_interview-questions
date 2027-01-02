function maximumSaleItems(items, budget) {
  const count = new Map();
  for (const [f] of items) count.set(f, (count.get(f) ?? 0) + 1);
  const top = [...count.keys()].reduce((a, b) => Math.max(a, b));
  const partners = new Map();
  for (const f of count.keys()) {
    let found = -1;
    for (let m = f; m <= top; m += f) found += count.get(m) ?? 0;
    partners.set(f, found);
  }
  const sorted = [...items].sort((a, b) => a[1] - b[1]);
  const cheapest = sorted[0][1];
  let total = 0;
  for (const [factor, price] of sorted) {
    if (price >= 2 * cheapest) break;
    const take = Math.min(partners.get(factor), Math.floor(budget / price));
    total += 2 * take;
    budget -= take * price;
  }
  return total + Math.floor(budget / cheapest);
}

module.exports = { maximumSaleItems };
