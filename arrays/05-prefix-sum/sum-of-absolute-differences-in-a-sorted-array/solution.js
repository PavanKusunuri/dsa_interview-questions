function getSumAbsoluteDifferences(nums) {
  const total = nums.reduce((a, b) => a + b, 0);
  const n = nums.length;
  let left = 0;
  return nums.map((x, i) => {
    const value = x * i - left + (total - left - x) - x * (n - i - 1);
    left += x;
    return value;
  });
}

module.exports = { getSumAbsoluteDifferences };
