const MOD = 1000000007;
// (a * b) % MOD without losing precision
const mulmod = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
function sumDecoded(nums) {
  let total = 0;
  for (const value of nums) {
    const digits = String(Math.floor(value / 10));
    const width = value % 10;
    let base = Number(digits.slice(0, width)) % MOD;
    let power = 1;
    for (let e = Number(digits.slice(width)); e > 0; e = Math.floor(e / 2)) {
      if (e % 2) power = mulmod(power, base);
      base = mulmod(base, base);
    }
    total = (total + power) % MOD;
  }
  return total;
}

module.exports = { sumDecoded };
