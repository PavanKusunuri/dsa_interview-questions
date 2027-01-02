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
function minInversionCount(nums, k) {
  const values = [...new Set(nums)].sort((a, b) => a - b);
  const order = nums.map((v) => lowerBound(values, v) + 1);
  const tree = new Array(values.length + 1).fill(0);
  const add = (i, change) => {
    for (; i < tree.length; i += i & -i) tree[i] += change;
  };
  const count = (i) => {
    let total = 0;
    for (; i > 0; i &= i - 1) total += tree[i];
    return total;
  };
  let inversions = 0;
  let best = Infinity;
  order.forEach((r, i) => {
    inversions += Math.min(i, k - 1) - count(r);
    add(r, 1);
    if (i < k - 1) return;
    best = Math.min(best, inversions);
    const old = order[i - k + 1];
    inversions -= count(old - 1);
    add(old, -1);
  });
  return best;
}

module.exports = { minInversionCount };
