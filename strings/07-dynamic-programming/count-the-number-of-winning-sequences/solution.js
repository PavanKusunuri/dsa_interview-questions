function countWinningSequences(s) {
  const mod = 1000000007;
  const n = s.length;
  const width = 2 * n + 1;
  let dp = [0, 1, 2, 3].map(() => new Int32Array(width));
  dp[3][n] = 1;
  for (const c of s) {
    const alice = 'FWE'.indexOf(c);
    const next = [0, 1, 2, 3].map(() => new Int32Array(width));
    for (let bob = 0; bob < 3; bob++) {
      const gain = [0, 1, -1][(bob - alice + 3) % 3];
      for (let last = 0; last < 4; last++) {
        if (last === bob) continue;
        for (let score = 0; score < width; score++) {
          if (dp[last][score]) next[bob][score + gain] = (next[bob][score + gain] + dp[last][score]) % mod;
        }
      }
    }
    dp = next;
  }
  let total = 0;
  for (const row of dp) for (let score = n + 1; score < width; score++) total = (total + row[score]) % mod;
  return total;
}

module.exports = { countWinningSequences };
