const MOD = 1000000007;
// (a * b) % MOD without losing precision
const mulmod = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
function numFactoredBinaryTrees(arr) {
  const ways = new Map();
  let total = 0;
  for (const x of [...arr].sort((a, b) => a - b)) {
    let count = 1;
    for (const [a, w] of ways) {
      if (x % a === 0 && ways.has(x / a)) count = (count + mulmod(w, ways.get(x / a))) % MOD;
    }
    ways.set(x, count);
    total = (total + count) % MOD;
  }
  return total;
}

module.exports = { numFactoredBinaryTrees };
