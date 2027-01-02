const MOD = 1000000007;
// (a * b) % MOD without losing precision
const mulmod = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
function sumSubseqWidths(nums) {
  const s = [...nums].sort((a, b) => a - b);
  let total = 0;
  let power = 1;
  for (let i = 0; i < s.length; i++) {
    const difference = (s[i] - s[s.length - 1 - i] + MOD) % MOD;
    total = (total + mulmod(difference, power)) % MOD;
    power = (power * 2) % MOD;
  }
  return total;
}

module.exports = { sumSubseqWidths };
