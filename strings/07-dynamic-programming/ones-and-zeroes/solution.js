function findMaxForm(strs, m, n) {
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (const s of strs) {
    const zeros = s.split('0').length - 1;
    const ones = s.length - zeros;
    for (let z = m; z >= zeros; z--) {
      for (let o = n; o >= ones; o--) {
        dp[z][o] = Math.max(dp[z][o], dp[z - zeros][o - ones] + 1);
      }
    }
  }
  return dp[m][n];
}

module.exports = { findMaxForm };
