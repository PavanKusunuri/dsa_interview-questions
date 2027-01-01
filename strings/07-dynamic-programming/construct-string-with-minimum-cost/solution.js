function minimumCostConstruct(target, words, costs) {
  const cheapest = new Map();
  words.forEach((w, i) => cheapest.set(w, Math.min(costs[i], cheapest.get(w) ?? Infinity)));
  const lengths = [...new Set(words.map((w) => w.length))].sort((a, b) => a - b);
  const n = target.length;
  const dp = new Array(n + 1).fill(Infinity);
  dp[0] = 0;
  for (let i = 0; i < n; i++) {
    if (dp[i] === Infinity) continue;
    for (const size of lengths) {
      if (i + size > n) break;
      const cost = cheapest.get(target.slice(i, i + size));
      if (cost !== undefined) dp[i + size] = Math.min(dp[i + size], dp[i] + cost);
    }
  }
  return dp[n] === Infinity ? -1 : dp[n];
}

module.exports = { minimumCostConstruct };
