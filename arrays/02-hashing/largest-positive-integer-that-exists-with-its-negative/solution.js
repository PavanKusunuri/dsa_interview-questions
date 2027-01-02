function findMaxK(nums) {
  const have = new Set(nums);
  return nums.reduce((best, x) => (x > best && have.has(-x) ? x : best), -1);
}

module.exports = { findMaxK };
