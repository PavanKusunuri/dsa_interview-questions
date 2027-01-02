function maximizeSum(nums, k) {
  return Math.max(...nums) * k + (k * (k - 1)) / 2;
}

module.exports = { maximizeSum };
