function smallestRangeI(nums, k) {
  return Math.max(0, Math.max(...nums) - Math.min(...nums) - 2 * k);
}

module.exports = { smallestRangeI };
