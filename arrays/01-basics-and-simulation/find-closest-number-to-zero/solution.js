function findClosestNumber(nums) {
  return nums.reduce((best, x) =>
    Math.abs(x) < Math.abs(best) || (Math.abs(x) === Math.abs(best) && x > best) ? x : best
  );
}

module.exports = { findClosestNumber };
