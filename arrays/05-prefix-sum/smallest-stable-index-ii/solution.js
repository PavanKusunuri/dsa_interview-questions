function firstStableIndex(nums, k) {
  const suffix = [...nums];
  for (let i = nums.length - 2; i >= 0; i--) suffix[i] = Math.min(suffix[i], suffix[i + 1]);
  let top = 0;
  for (let i = 0; i < nums.length; i++) {
    top = Math.max(top, nums[i]);
    if (top - suffix[i] <= k) return i;
  }
  return -1;
}

module.exports = { firstStableIndex };
