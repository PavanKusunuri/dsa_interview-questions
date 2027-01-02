function maxProfit(prices, profits) {
  const top = prices.reduce((a, b) => Math.max(a, b));
  const sweep = (order, flip) => {
    const tree = new Array(top + 1).fill(-Infinity);
    const found = new Array(prices.length);
    for (const at of order) {
      const key = flip ? top + 1 - prices[at] : prices[at];
      let best = -Infinity;
      for (let i = key - 1; i > 0; i &= i - 1) best = Math.max(best, tree[i]);
      found[at] = best;
      for (let i = key; i <= top; i += i & -i) tree[i] = Math.max(tree[i], profits[at]);
    }
    return found;
  };
  const order = [...prices.keys()];
  const left = sweep(order, false);
  const right = sweep([...order].reverse(), true);
  return profits.reduce((best, p, i) => Math.max(best, left[i] + p + right[i]), -1);
}

module.exports = { maxProfit };
