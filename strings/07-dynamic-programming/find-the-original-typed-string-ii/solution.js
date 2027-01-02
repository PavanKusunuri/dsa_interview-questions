function possibleStringCount(word, k) {
  const mod = 1000000007n;
  const runs = word.match(/(.)\1*/g).map((run) => run.length);
  let total = 1n;
  for (const r of runs) total = (total * BigInt(r)) % mod;
  if (runs.length >= k) return Number(total);
  const m = Number(mod);
  let dp = new Array(k).fill(0);
  dp[0] = 1;
  for (const r of runs) {
    const prefix = [0];
    for (const v of dp) prefix.push((prefix[prefix.length - 1] + v) % m);
    dp = dp.map((_, x) => (prefix[x] - prefix[Math.max(0, x - r)] + m) % m);
  }
  const short = dp.reduce((a, b) => (a + b) % m, 0);
  return (Number(total) - short + m) % m;
}

module.exports = { possibleStringCount };
