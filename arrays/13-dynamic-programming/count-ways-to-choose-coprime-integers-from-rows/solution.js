const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const MOD = 1000000007;
// (a * b) % MOD without losing precision
const mulmod = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
function countCoprime(mat) {
  let ways = new Map([[0, 1]]);
  for (const row of mat) {
    const options = new Map();
    for (const v of row) options.set(v, (options.get(v) ?? 0) + 1);
    const grown = new Map();
    for (const [g, count] of ways) {
      for (const [value, times] of options) {
        const key = gcd(g, value);
        grown.set(key, ((grown.get(key) ?? 0) + mulmod(count, times)) % MOD);
      }
    }
    ways = grown;
  }
  return ways.get(1) ?? 0;
}

module.exports = { countCoprime };
