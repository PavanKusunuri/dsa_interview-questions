function minOperations(nums, k) {
  const seen = new Set();
  for (let i = nums.length - 1; i >= 0; i--) {
    if (nums[i] <= k) seen.add(nums[i]);
    if (seen.size === k) return nums.length - i;
  }
}

module.exports = { minOperations };
