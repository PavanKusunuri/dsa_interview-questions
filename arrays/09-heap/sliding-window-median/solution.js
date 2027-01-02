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
function medianSlidingWindow(nums, k) {
  const window = nums.slice(0, k).sort((a, b) => a - b);
  const result = [];
  for (let i = k; i <= nums.length; i++) {
    result.push((window[(k - 1) >> 1] + window[k >> 1]) / 2);
    if (i < nums.length) {
      window.splice(lowerBound(window, nums[i - k]), 1);
      window.splice(lowerBound(window, nums[i]), 0, nums[i]);
    }
  }
  return result;
}

module.exports = { medianSlidingWindow };
