function minOperations(nums, k) {
  return nums.reduce((a, b) => a + b, 0) % k;
}

module.exports = { minOperations };
