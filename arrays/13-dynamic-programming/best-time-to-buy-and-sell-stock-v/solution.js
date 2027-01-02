function maximumProfit(prices, k) {
  const free = new Array(k + 1).fill(0);
  const long = new Array(k + 1).fill(-Infinity);
  const short = new Array(k + 1).fill(-Infinity);
  for (const p of prices) {
    for (let j = k; j > 0; j--) {
      free[j] = Math.max(free[j], long[j] + p, short[j] - p);
      long[j] = Math.max(long[j], free[j - 1] - p);
      short[j] = Math.max(short[j], free[j - 1] + p);
    }
  }
  return Math.max(...free);
}

module.exports = { maximumProfit };
