function findUnsortedSubarray(nums) {
  const n = nums.length;
  let left = 0;
  let right = -1;
  let high = -Infinity;
  let low = Infinity;
  for (let i = 0; i < n; i++) {
    high = Math.max(high, nums[i]);
    if (nums[i] < high) right = i;
    low = Math.min(low, nums[n - 1 - i]);
    if (nums[n - 1 - i] > low) left = n - 1 - i;
  }
  return right >= 0 ? right - left + 1 : 0;
}

module.exports = { findUnsortedSubarray };
