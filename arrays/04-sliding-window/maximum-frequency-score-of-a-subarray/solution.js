const MOD = 1000000007;
// (a * b) % MOD without losing precision
const mulmod = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
function maxFrequencyScore(nums, k) {
  const power = (x, e) => {
    let result = 1;
    for (let base = x % MOD; e; e >>= 1) {
      if (e & 1) result = mulmod(result, base);
      base = mulmod(base, base);
    }
    return result;
  };
  const count = new Map();
  let score = 0;
  let best = 0;
  const change = (x, step) => {
    const old = count.get(x) ?? 0;
    if (old) score = (score - power(x, old) + MOD) % MOD;
    count.set(x, old + step);
    if (old + step) score = (score + power(x, old + step)) % MOD;
  };
  nums.forEach((x, i) => {
    change(x, 1);
    if (i >= k) change(nums[i - k], -1);
    if (i >= k - 1) best = Math.max(best, score);
  });
  return best;
}

module.exports = { maxFrequencyScore };
