const MOD = 1000000007;
// (a * b) % MOD without losing precision
const mulmod = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
function sumOfPowers(nums, k) {
  const a = [...nums].sort((x, y) => x - y);
  const n = a.length;
  const count = (d) => {
    let ways = new Array(n).fill(1);
    for (let round = 1; round < k; round++) {
      let running = 0;
      let p = 0;
      ways = a.map((x, i) => {
        while (p < i && x - a[p] >= d) running = (running + ways[p++]) % MOD;
        return running;
      });
    }
    return ways.reduce((s, w) => (s + w) % MOD, 0);
  };
  const gaps = new Set();
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) gaps.add(a[j] - a[i]);
  const limit = Math.floor((a[n - 1] - a[0]) / (k - 1));
  let total = 0;
  let previous = 0;
  for (const d of [...gaps].sort((x, y) => x - y)) {
    if (d > limit) break;
    total = (total + mulmod(count(d), d - previous)) % MOD;
    previous = d;
  }
  return total;
}

module.exports = { sumOfPowers };
