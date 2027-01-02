function alternatingSum(nums) {
  return nums.reduce((total, x, i) => total + (i % 2 ? -x : x), 0);
}

module.exports = { alternatingSum };
