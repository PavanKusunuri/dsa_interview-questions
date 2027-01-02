const MOD = 1000000007;
// (a * b) % MOD without losing precision
const mulmod = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
function countValidSubsets(parent, nums, k) {
  const combine = (a, b) => {
    const result = new Array(k).fill(0);
    for (let i = 0; i < k; i++) {
      if (!a[i]) continue;
      for (let j = 0; j < k; j++) {
        if (b[j]) result[(i + j) % k] = (result[(i + j) % k] + mulmod(a[i], b[j] % MOD)) % MOD;
      }
    }
    return result;
  };
  const skip = nums.map(() => {
    const row = new Array(k).fill(0);
    row[0] = 1;
    return row;
  });
  const take = nums.map((v) => {
    const row = new Array(k).fill(0);
    row[v % k] = 1;
    return row;
  });
  for (let v = nums.length - 1; v > 0; v--) {
    const p = parent[v];
    take[p] = combine(take[p], skip[v]);
    skip[p] = combine(skip[p], skip[v].map((x, r) => (x + take[v][r]) % MOD));
  }
  return (skip[0][0] + take[0][0] - 1 + MOD) % MOD;
}

module.exports = { countValidSubsets };
