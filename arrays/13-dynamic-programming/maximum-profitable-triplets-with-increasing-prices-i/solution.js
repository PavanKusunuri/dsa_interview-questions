function maxProfit(prices, profits) {
  let best = -1;
  prices.forEach((price, j) => {
    let left = -Infinity;
    let right = -Infinity;
    for (let i = 0; i < j; i++) if (prices[i] < price) left = Math.max(left, profits[i]);
    for (let k = j + 1; k < prices.length; k++) if (prices[k] > price) right = Math.max(right, profits[k]);
    best = Math.max(best, left + profits[j] + right);
  });
  return best;
}

module.exports = { maxProfit };
