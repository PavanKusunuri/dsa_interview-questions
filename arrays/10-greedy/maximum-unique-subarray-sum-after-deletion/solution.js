function maxSum(nums) {
  const positive = new Set(nums.filter((x) => x > 0));
  return positive.size ? [...positive].reduce((a, b) => a + b, 0) : Math.max(...nums);
}

module.exports = { maxSum };
