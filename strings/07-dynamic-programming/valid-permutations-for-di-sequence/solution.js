function numPermsDISequence(s) {
  const mod = 1000000007;
  let dp = [1];
  for (let i = 1; i <= s.length; i++) {
    const next = new Array(i + 1).fill(0);
    let total = 0;
    if (s[i - 1] === 'I') {
      for (let j = 1; j <= i; j++) next[j] = total = (total + dp[j - 1]) % mod;
    } else {
      for (let j = i - 1; j >= 0; j--) next[j] = total = (total + dp[j]) % mod;
    }
    dp = next;
  }
  return dp.reduce((a, b) => (a + b) % mod, 0);
}

module.exports = { numPermsDISequence };
