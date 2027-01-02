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
function minimumDifference(nums) {
  const n = nums.length / 2;
  const total = nums.reduce((a, b) => a + b, 0);
  const bySize = (values) => {
    const groups = [[0], ...values.map(() => [])];
    values.forEach((v, i) => {
      for (let k = i + 1; k > 0; k--) for (const s of groups[k - 1]) groups[k].push(s + v);
    });
    return groups;
  };
  const left = bySize(nums.slice(0, n));
  const right = bySize(nums.slice(n));
  let best = Infinity;
  for (let k = 0; k <= n; k++) {
    const others = right[n - k].sort((a, b) => a - b);
    for (const a of left[k]) {
      const i = lowerBound(others, total / 2 - a);
      for (const j of [i - 1, i]) {
        if (j >= 0 && j < others.length) best = Math.min(best, Math.abs(total - 2 * (a + others[j])));
      }
    }
  }
  return best;
}

module.exports = { minimumDifference };
