function maxProfit(prices, strategy, k) {
  const value = [0];
  const price = [0];
  prices.forEach((p, i) => {
    value.push(value[i] + p * strategy[i]);
    price.push(price[i] + p);
  });
  const base = value[prices.length];
  let best = base;
  for (let i = 0; i + k <= prices.length; i++) {
    best = Math.max(best, base - (value[i + k] - value[i]) + price[i + k] - price[i + k / 2]);
  }
  return best;
}

module.exports = { maxProfit };
