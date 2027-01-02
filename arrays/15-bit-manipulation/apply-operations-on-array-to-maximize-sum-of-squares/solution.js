const MOD = 1000000007;
// (a * b) % MOD without losing precision
const mulmod = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
function maxSum(nums, k) {
  const count = new Array(31).fill(0);
  for (const x of nums) for (let bit = 0; bit < 31; bit++) count[bit] += (x >> bit) & 1;
  let total = 0;
  for (let i = 0; i < k; i++) {
    let value = 0;
    for (let bit = 0; bit < 31; bit++) {
      if (!count[bit]) continue;
      count[bit]--;
      value += 2 ** bit;
    }
    value %= 1000000007;
    total = (total + mulmod(value, value)) % 1000000007;
  }
  return total;
}

module.exports = { maxSum };
