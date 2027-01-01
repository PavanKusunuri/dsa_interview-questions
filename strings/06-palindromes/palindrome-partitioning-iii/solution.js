function palindromePartitionIii(s, k) {
  const n = s.length;
  const cost = Array.from({ length: n }, () => new Array(n).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = i + 1; j < n; j++) cost[i][j] = cost[i + 1][j - 1] + (s[i] !== s[j] ? 1 : 0);
  }
  let dp = [...cost[0]];
  for (let parts = 2; parts <= k; parts++) {
    const next = new Array(n).fill(n);
    for (let end = parts - 1; end < n; end++) {
      for (let start = parts - 1; start <= end; start++) {
        next[end] = Math.min(next[end], dp[start - 1] + cost[start][end]);
      }
    }
    dp = next;
  }
  return dp[n - 1];
}

module.exports = { palindromePartitionIii };
