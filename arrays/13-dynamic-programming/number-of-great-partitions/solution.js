function countPartitions(nums, k) {
  const MOD = 1000000007;
  if (nums.reduce((a, b) => a + b, 0) < 2 * k) return 0;
  const ways = new Array(k).fill(0);
  ways[0] = 1;
  let all = 1;
  for (const x of nums) {
    for (let s = k - 1; s >= x; s--) ways[s] = (ways[s] + ways[s - x]) % MOD;
    all = (all * 2) % MOD;
  }
  for (const w of ways) all = (all - ((2 * w) % MOD) + MOD) % MOD;
  return all;
}

module.exports = { countPartitions };
