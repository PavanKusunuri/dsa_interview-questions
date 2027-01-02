function minimumCoins(prices) {
  const n = prices.length;
  const best = new Array(n + 2).fill(0);
  for (let i = n; i > 0; i--) {
    best[i] = prices[i - 1] + (2 * i >= n ? 0 : Math.min(...best.slice(i + 1, 2 * i + 2)));
  }
  return best[1];
}

module.exports = { minimumCoins };
