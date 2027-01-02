const MOD = 1000000007;
// (a * b) % MOD without losing precision
const mulmod = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
function sumOfPower(nums) {
  const M = 1000000007;
  let total = 0;
  let minimums = 0;
  for (const x of [...nums].sort((a, b) => a - b)) {
    total = (total + mulmod(mulmod(x % M, x % M), (x + minimums) % M)) % M;
    minimums = (2 * minimums + x) % M;
  }
  return total;
}

module.exports = { sumOfPower };
