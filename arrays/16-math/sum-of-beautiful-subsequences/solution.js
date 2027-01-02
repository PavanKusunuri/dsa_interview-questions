const MOD = 1000000007;
// (a * b) % MOD without losing precision
const mulmod = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
// first index whose value is >= x
const lowerBound = (a, x) => {
  let low = 0;
  let high = a.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (a[mid] < x) low = mid + 1;
    else high = mid;
  }
  return low;
};
function totalBeauty(nums) {
  const top = nums.reduce((a, b) => Math.max(a, b));
  const divisors = new Map();
  const lists = Array.from({ length: top + 1 }, () => []);
  for (const x of nums) {
    if (!divisors.has(x)) {
      const found = [];
      for (let d = 1; d * d <= x; d++) {
        if (x % d) continue;
        found.push(d);
        if (d * d !== x) found.push(x / d);
      }
      divisors.set(x, found);
    }
    for (const d of divisors.get(x)) lists[d].push(x);
  }
  const exact = new Array(top + 1).fill(0);
  let answer = 0;
  for (let g = top; g > 0; g--) {
    const values = lists[g];
    if (!values.length) continue;
    const sorted = [...new Set(values)].sort((a, b) => a - b);
    const tree = new Array(sorted.length + 1).fill(0);
    let count = 0;
    for (const v of values) {
      const rank = lowerBound(sorted, v) + 1;
      let ways = 1;
      for (let i = rank - 1; i > 0; i &= i - 1) ways = (ways + tree[i]) % MOD;
      count = (count + ways) % MOD;
      for (let i = rank; i < tree.length; i += i & -i) tree[i] = (tree[i] + ways) % MOD;
    }
    for (let multiple = 2 * g; multiple <= top; multiple += g) count = (count - exact[multiple] + MOD) % MOD;
    exact[g] = count;
    answer = (answer + mulmod(g, count)) % MOD;
  }
  return answer;
}

module.exports = { totalBeauty };
