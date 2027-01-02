function minOperations(nums) {
  return nums.filter((x, i) => i && x !== nums[i - 1]).length;
}

module.exports = { minOperations };
