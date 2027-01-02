function findErrorNums(nums) {
  const n = nums.length;
  const distinct = [...new Set(nums)].reduce((a, b) => a + b, 0);
  return [nums.reduce((a, b) => a + b, 0) - distinct, (n * (n + 1)) / 2 - distinct];
}

module.exports = { findErrorNums };
