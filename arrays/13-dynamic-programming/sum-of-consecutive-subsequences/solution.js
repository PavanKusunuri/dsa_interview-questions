const MOD = 1000000007;
// (a * b) % MOD without losing precision
const mulmod = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
function getSum(nums) {
  let total = 0;
  for (const x of nums) total = (total - x + MOD) % MOD;
  for (const step of [1, -1]) {
    const count = new Map();
    const ending = new Map();
    for (const x of nums) {
      const ways = ((count.get(x - step) ?? 0) + 1) % MOD;
      const value = ((ending.get(x - step) ?? 0) + mulmod(x, ways)) % MOD;
      count.set(x, ((count.get(x) ?? 0) + ways) % MOD);
      ending.set(x, ((ending.get(x) ?? 0) + value) % MOD);
      total = (total + value) % MOD;
    }
  }
  return total;
}

module.exports = { getSum };
