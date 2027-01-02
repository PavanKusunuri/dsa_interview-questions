function minOperations(nums) {
  return nums.reduce((total, x, i) => total + (i ? Math.max(0, nums[i - 1] - x) : 0), 0);
}

module.exports = { minOperations };
