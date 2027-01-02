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
// first index whose value is > x
const upperBound = (a, x) => {
  let low = 0;
  let high = a.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (a[mid] <= x) low = mid + 1;
    else high = mid;
  }
  return low;
};
function shadowPairs(nums) {
  const solve = (low, high) => {
    if (high - low < 2) return 0;
    const mid = (low + high) >> 1;
    let total = solve(low, mid) + solve(mid, high);
    const starts = [];
    const ends = [];
    let seen = [];
    for (let i = mid - 1; i >= low; i--) {
      const at = upperBound(seen, nums[i]);
      starts.push([at < seen.length ? seen[at] : Infinity, nums[i]]);
      seen.splice(at, 0, nums[i]);
    }
    seen = [];
    for (let i = mid; i < high; i++) {
      const at = lowerBound(seen, nums[i]);
      ends.push([nums[i], at ? seen[at - 1] : -Infinity]);
      seen.splice(at, 0, nums[i]);
    }
    starts.sort((a, b) => b[0] - a[0]);
    ends.sort((a, b) => b[0] - a[0]);
    const active = [];
    let used = 0;
    for (const [v, floor] of ends) {
      while (used < starts.length && starts[used][0] >= v) {
        const first = starts[used++][1];
        active.splice(lowerBound(active, first), 0, first);
      }
      total += lowerBound(active, v) - lowerBound(active, floor);
    }
    return total;
  };
  return solve(0, nums.length);
}

module.exports = { shadowPairs };
