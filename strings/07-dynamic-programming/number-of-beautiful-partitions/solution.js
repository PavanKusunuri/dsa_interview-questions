function beautifulPartitions(s, k, minLength) {
  const mod = 1000000007;
  const n = s.length;
  const prime = (c) => '2357'.includes(c);
  if (!prime(s[0]) || prime(s[n - 1])) return 0;
  const legal = (i) => i === 0 || i === n || (!prime(s[i - 1]) && prime(s[i]));
  let dp = new Array(n + 1).fill(0);
  dp[0] = 1;
  for (let part = 0; part < k; part++) {
    const next = new Array(n + 1).fill(0);
    let running = 0;
    for (let i = minLength; i <= n; i++) {
      running = (running + dp[i - minLength]) % mod;
      if (legal(i)) next[i] = running;
    }
    dp = next;
  }
  return dp[n];
}

module.exports = { beautifulPartitions };
