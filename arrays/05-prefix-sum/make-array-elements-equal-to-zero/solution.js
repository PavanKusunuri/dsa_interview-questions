function countValidSelections(nums) {
  const total = nums.reduce((a, b) => a + b, 0);
  let left = 0;
  let result = 0;
  for (const x of nums) {
    left += x;
    if (x === 0) result += Math.max(0, 2 - Math.abs(total - 2 * left));
  }
  return result;
}

module.exports = { countValidSelections };
