function missingNumber(nums) {
  const n = nums.length;
  return nums.reduce((rest, x) => rest - x, (n * (n + 1)) / 2);
}

module.exports = { missingNumber };
