const MOD = 1000000007;
// (a * b) % MOD without losing precision
const mulmod = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
function countTrapezoids(points) {
  const rows = new Map();
  for (const [, y] of points) rows.set(y, (rows.get(y) ?? 0) + 1);
  let total = 0;
  let earlier = 0;
  for (const count of rows.values()) {
    const segments = ((count * (count - 1)) / 2) % MOD;
    total = (total + mulmod(segments, earlier)) % MOD;
    earlier = (earlier + segments) % MOD;
  }
  return total;
}

module.exports = { countTrapezoids };
