function maxProfit(prices) {
  let hold = -Infinity;
  let sold = 0;
  let free = 0;
  for (const p of prices) [hold, sold, free] = [Math.max(hold, free - p), hold + p, Math.max(free, sold)];
  return Math.max(sold, free);
}

module.exports = { maxProfit };
