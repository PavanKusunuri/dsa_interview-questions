function specialPerm(nums) {
  const n = nums.length;
  const MOD = 1000000007;
  const linked = nums.map((a, i) => [...nums.keys()].filter((j) => j !== i && (a % nums[j] === 0 || nums[j] % a === 0)));
  const ways = Array.from({ length: 1 << n }, () => new Array(n).fill(0));
  for (let i = 0; i < n; i++) ways[1 << i][i] = 1;
  for (let mask = 0; mask < 1 << n; mask++) {
    for (let last = 0; last < n; last++) {
      if (!ways[mask][last]) continue;
      for (const j of linked[last]) {
        if ((mask >> j) & 1) continue;
        const grown = mask | (1 << j);
        ways[grown][j] = (ways[grown][j] + ways[mask][last]) % MOD;
      }
    }
  }
  return ways[(1 << n) - 1].reduce((a, b) => (a + b) % MOD, 0);
}

module.exports = { specialPerm };
