function minOperations(nums) {
  return nums.some((x) => x !== nums[0]) ? 1 : 0;
}

module.exports = { minOperations };
