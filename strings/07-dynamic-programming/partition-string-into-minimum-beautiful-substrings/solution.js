function minimumBeautifulSubstrings(s) {
  const n = s.length;
  const powers = new Set();
  for (let value = 1n; value.toString(2).length <= n; value *= 5n) powers.add(value.toString(2));
  const dp = new Array(n + 1).fill(n + 1);
  dp[0] = 0;
  for (let i = 1; i <= n; i++) {
    for (let j = 0; j < i; j++) {
      if (powers.has(s.slice(j, i))) dp[i] = Math.min(dp[i], dp[j] + 1);
    }
  }
  return dp[n] <= n ? dp[n] : -1;
}

module.exports = { minimumBeautifulSubstrings };
