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
function maxBalancedSubsequenceSum(nums) {
  const keys = [...new Set(nums.map((x, i) => x - i))].sort((a, b) => a - b);
  const tree = new Array(keys.length + 1).fill(0);
  let best = -Infinity;
  nums.forEach((x, i) => {
    let at = lowerBound(keys, x - i) + 1;
    let before = 0;
    for (let j = at; j > 0; j &= j - 1) before = Math.max(before, tree[j]);
    const total = x + before;
    best = Math.max(best, total);
    for (; at <= keys.length; at += at & -at) tree[at] = Math.max(tree[at], total);
  });
  return best;
}

module.exports = { maxBalancedSubsequenceSum };
