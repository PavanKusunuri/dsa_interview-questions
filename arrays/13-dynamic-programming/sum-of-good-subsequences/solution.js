function sumOfGoodSubsequences(nums) {
  const MOD = 1000000007;
  const count = new Map();
  const total = new Map();
  for (const x of nums) {
    const ways = (1 + (count.get(x - 1) ?? 0) + (count.get(x + 1) ?? 0)) % MOD;
    const value = (x * ways + (total.get(x - 1) ?? 0) + (total.get(x + 1) ?? 0)) % MOD;
    count.set(x, ((count.get(x) ?? 0) + ways) % MOD);
    total.set(x, ((total.get(x) ?? 0) + value) % MOD);
  }
  return [...total.values()].reduce((a, b) => (a + b) % MOD, 0);
}

module.exports = { sumOfGoodSubsequences };
