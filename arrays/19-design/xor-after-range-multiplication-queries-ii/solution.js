const MOD = 1000000007;
// (a * b) % MOD without losing precision
const mulmod = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
function xorAfterQueries(nums, queries) {
  const n = nums.length;
  const a = [...nums];
  const limit = Math.floor(Math.sqrt(n)) + 1;
  const inverse = (v) => {
    let result = 1;
    let base = v;
    for (let e = MOD - 2; e > 0; e = Math.floor(e / 2)) {
      if (e % 2) result = mulmod(result, base);
      base = mulmod(base, base);
    }
    return result;
  };
  const small = new Map();
  for (const [left, right, step, v] of queries) {
    if (step >= limit) {
      for (let i = left; i <= right; i += step) a[i] = mulmod(a[i], v);
    } else {
      if (!small.has(step)) small.set(step, []);
      small.get(step).push([left, right, v]);
    }
  }
  for (const [step, group] of small) {
    const factor = new Array(n).fill(1);
    for (const [left, right, v] of group) {
      factor[left] = mulmod(factor[left], v);
      const stop = left + (Math.floor((right - left) / step) + 1) * step;
      if (stop < n) factor[stop] = mulmod(factor[stop], inverse(v));
    }
    for (let i = 0; i < n; i++) {
      if (i >= step) factor[i] = mulmod(factor[i], factor[i - step]);
      if (factor[i] !== 1) a[i] = mulmod(a[i], factor[i]);
    }
  }
  return a.reduce((x, y) => x ^ y);
}

module.exports = { xorAfterQueries };
