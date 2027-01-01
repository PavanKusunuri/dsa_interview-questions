function minimumChangesSemiPalindromes(s, k) {
  const n = s.length;
  const cost = (i, j) => {
    const length = j - i;
    let best = length;
    for (let d = 1; d < length; d++) {
      if (length % d) continue;
      let changes = 0;
      for (let x = 0; x < length; x++) {
        const mirror = (length / d - 1 - Math.floor(x / d)) * d + (x % d);
        if (x < mirror && s[i + x] !== s[i + mirror]) changes++;
      }
      best = Math.min(best, changes);
    }
    return best;
  };
  const table = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n + 1 }, (_, j) => (j - i >= 2 ? cost(i, j) : Infinity))
  );
  let dp = new Array(n + 1).fill(Infinity);
  dp[0] = 0;
  for (let part = 0; part < k; part++) {
    const next = new Array(n + 1).fill(Infinity);
    for (let j = 2; j <= n; j++) {
      for (let i = 0; i <= j - 2; i++) next[j] = Math.min(next[j], dp[i] + table[i][j]);
    }
    dp = next;
  }
  return dp[n];
}

module.exports = { minimumChangesSemiPalindromes };
