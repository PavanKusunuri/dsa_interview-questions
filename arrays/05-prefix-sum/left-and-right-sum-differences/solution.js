function leftRightDifference(nums) {
  const total = nums.reduce((a, b) => a + b, 0);
  let left = 0;
  return nums.map((x) => {
    const difference = Math.abs(left - (total - left - x));
    left += x;
    return difference;
  });
}

module.exports = { leftRightDifference };
