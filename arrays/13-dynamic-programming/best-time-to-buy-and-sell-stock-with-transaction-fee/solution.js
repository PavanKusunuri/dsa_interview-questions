function maxProfit(prices, fee) {
  let hold = -Infinity;
  let free = 0;
  for (const p of prices) [hold, free] = [Math.max(hold, free - p), Math.max(free, hold + p - fee)];
  return free;
}

module.exports = { maxProfit };
