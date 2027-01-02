function minOperations(nums, k) {
  return nums.reduce((a, b) => a ^ b, k).toString(2).split('1').length - 1;
}

module.exports = { minOperations };
