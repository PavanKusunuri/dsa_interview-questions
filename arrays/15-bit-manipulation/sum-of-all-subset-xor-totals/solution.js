function subsetXORSum(nums) {
  return nums.reduce((a, b) => a | b, 0) * 2 ** (nums.length - 1);
}

module.exports = { subsetXORSum };
