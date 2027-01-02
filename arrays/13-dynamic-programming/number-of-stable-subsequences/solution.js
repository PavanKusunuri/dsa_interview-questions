function countStableSubsequences(nums) {
  const MOD = 1000000007;
  const one = [0, 0];
  const two = [0, 0];
  for (const x of nums) {
    const p = x % 2;
    const started = 1 + one[1 - p] + two[1 - p];
    two[p] = (two[p] + one[p]) % MOD;
    one[p] = (one[p] + started) % MOD;
  }
  return (one[0] + one[1] + two[0] + two[1]) % MOD;
}

module.exports = { countStableSubsequences };
