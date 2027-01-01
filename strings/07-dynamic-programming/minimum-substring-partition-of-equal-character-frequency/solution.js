function minimumSubstringsInPartition(s) {
  const n = s.length;
  const dp = new Array(n + 1).fill(n);
  dp[0] = 0;
  for (let i = 1; i <= n; i++) {
    const count = new Map();
    let high = 0;
    for (let j = i - 1; j >= 0; j--) {
      const value = (count.get(s[j]) ?? 0) + 1;
      count.set(s[j], value);
      high = Math.max(high, value);
      if (high * count.size === i - j) dp[i] = Math.min(dp[i], dp[j] + 1);
    }
  }
  return dp[n];
}

module.exports = { minimumSubstringsInPartition };
