function maxProfit(prices) {
  let cheapest = prices[0];
  let best = 0;
  for (const price of prices) {
    cheapest = Math.min(cheapest, price);
    best = Math.max(best, price - cheapest);
  }
  return best;
}

module.exports = { maxProfit };
