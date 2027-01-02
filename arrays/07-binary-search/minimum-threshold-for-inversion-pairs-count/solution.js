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
function minThreshold(nums, k) {
  const pairs = (x) => {
    const seen = [];
    let total = 0;
    for (const v of nums) {
      total += upperBound(seen, v + x) - upperBound(seen, v);
      if (total >= k) return true;
      seen.splice(upperBound(seen, v), 0, v);
    }
    return false;
  };
  const limit = nums.reduce((a, b) => Math.max(a, b)) - nums.reduce((a, b) => Math.min(a, b)) + 1;
  let low = 1;
  let high = limit;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (pairs(mid)) high = mid;
    else low = mid + 1;
  }
  return low < limit ? low : -1;
}

module.exports = { minThreshold };
