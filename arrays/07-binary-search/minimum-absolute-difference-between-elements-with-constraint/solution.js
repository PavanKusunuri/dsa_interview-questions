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
function minAbsoluteDifference(nums, x) {
  const values = [...new Set(nums)].sort((a, b) => a - b);
  const m = values.length;
  const tree = new Array(m + 1).fill(0);
  const add = (i) => {
    for (i++; i <= m; i += i & -i) tree[i]++;
  };
  const countBelow = (i) => {
    let total = 0;
    for (; i > 0; i -= i & -i) total += tree[i];
    return total;
  };
  const kth = (k) => {
    let at = 0;
    for (let step = 1 << 17; step; step >>= 1) {
      if (at + step <= m && tree[at + step] < k) {
        at += step;
        k -= tree[at];
      }
    }
    return values[at];
  };
  let best = Infinity;
  for (let i = x; i < nums.length; i++) {
    add(lowerBound(values, nums[i - x]));
    const below = countBelow(lowerBound(values, nums[i]));
    if (below > 0) best = Math.min(best, nums[i] - kth(below));
    if (below < i - x + 1) best = Math.min(best, kth(below + 1) - nums[i]);
  }
  return best;
}

module.exports = { minAbsoluteDifference };
