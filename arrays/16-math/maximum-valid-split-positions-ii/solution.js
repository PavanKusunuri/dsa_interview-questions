const gcd = (a, b) => (b ? gcd(b, a % b) : a);
function maxValidSplits(nums) {
  const n = nums.length;
  const score = (a) => {
    const whole = a.reduce((x, y) => gcd(x, y));
    let first = 0;
    for (let g = a[0]; g !== whole; ) g = gcd(g, a[++first]);
    let last = a.length - 1;
    for (let g = a[last]; g !== whole; ) g = gcd(g, a[--last]);
    return Math.max(0, last - first);
  };
  const removals = new Set();
  for (const order of [1, -1]) {
    let g = 0;
    for (let i = order > 0 ? 0 : n - 1; i >= 0 && i < n; i += order) {
      const next = gcd(g, nums[i]);
      if (next !== g) removals.add(i);
      g = next;
    }
  }
  let best = score(nums);
  for (const i of removals) best = Math.max(best, score(nums.filter((_, j) => j !== i)));
  return best;
}

module.exports = { maxValidSplits };
