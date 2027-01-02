function singleNumber(nums) {
  return nums.reduce((a, b) => a ^ b);
}

module.exports = { singleNumber };
