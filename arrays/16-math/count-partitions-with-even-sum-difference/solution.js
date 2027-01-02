function countPartitions(nums) {
  return nums.reduce((a, b) => a + b, 0) % 2 ? 0 : nums.length - 1;
}

module.exports = { countPartitions };
