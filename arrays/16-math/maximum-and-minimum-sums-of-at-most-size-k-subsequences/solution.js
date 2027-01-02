const MOD = 1000000007;
// (a * b) % MOD without losing precision
const mulmod = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
function minMaxSums(nums, k) {
  const s = [...nums].sort((a, b) => a - b);
  const n = s.length;
  const row = new Array(k).fill(0);
  row[0] = 1;
  let total = 0;
  let ways = 1;
  for (let i = 0; i < n; i++) {
    total = (total + mulmod(ways, (s[i] + s[n - 1 - i]) % MOD)) % MOD;
    ways = (2 * ways - row[k - 1] + MOD) % MOD;
    for (let j = Math.min(i + 1, k - 1); j > 0; j--) row[j] = (row[j] + row[j - 1]) % MOD;
  }
  return total;
}

module.exports = { minMaxSums };
