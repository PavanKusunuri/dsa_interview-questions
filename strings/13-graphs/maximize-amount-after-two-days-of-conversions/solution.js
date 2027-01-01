function maxAmount(initialCurrency, pairs1, rates1, pairs2, rates2) {
  const amounts = (pairs, rates) => {
    const graph = new Map();
    const link = (a, b, rate) => {
      if (!graph.has(a)) graph.set(a, []);
      graph.get(a).push([b, rate]);
    };
    pairs.forEach(([a, b], i) => {
      link(a, b, rates[i]);
      link(b, a, 1 / rates[i]);
    });
    const value = new Map([[initialCurrency, 1]]);
    const queue = [initialCurrency];
    for (let head = 0; head < queue.length; head++) {
      const u = queue[head];
      for (const [v, rate] of graph.get(u) ?? []) {
        if (value.has(v)) continue;
        value.set(v, value.get(u) * rate);
        queue.push(v);
      }
    }
    return value;
  };
  const first = amounts(pairs1, rates1);
  const second = amounts(pairs2, rates2);
  let best = 1;
  for (const [c, v] of first) if (second.has(c)) best = Math.max(best, v / second.get(c));
  return Math.round(best * 1e5) / 1e5;
}

module.exports = { maxAmount };
