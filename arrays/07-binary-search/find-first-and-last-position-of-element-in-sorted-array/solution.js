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
function searchRange(nums, target) {
  const start = lowerBound(nums, target);
  if (nums[start] !== target) return [-1, -1];
  return [start, lowerBound(nums, target + 1) - 1];
}

module.exports = { searchRange };
