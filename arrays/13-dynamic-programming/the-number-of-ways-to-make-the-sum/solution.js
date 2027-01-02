function numberOfWays(n) {
  const MOD = 1000000007;
  const ways = new Array(n + 1).fill(0);
  ways[0] = 1;
  for (const coin of [1, 2, 6]) {
    for (let s = coin; s <= n; s++) ways[s] = (ways[s] + ways[s - coin]) % MOD;
  }
  return [0, 4, 8].filter((used) => n >= used).reduce((total, used) => (total + ways[n - used]) % MOD, 0);
}

module.exports = { numberOfWays };
