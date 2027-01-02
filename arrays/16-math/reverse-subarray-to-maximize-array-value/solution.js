function maxValueAfterReverse(nums) {
  const n = nums.length;
  let total = 0;
  let gain = 0;
  let highestLow = -Infinity;
  let lowestHigh = Infinity;
  for (let i = 1; i < n; i++) {
    const [a, b] = [nums[i - 1], nums[i]];
    const d = Math.abs(a - b);
    total += d;
    gain = Math.max(gain, Math.abs(nums[0] - b) - d, Math.abs(nums[n - 1] - a) - d);
    highestLow = Math.max(highestLow, Math.min(a, b));
    lowestHigh = Math.min(lowestHigh, Math.max(a, b));
  }
  return total + Math.max(gain, 2 * (highestLow - lowestHigh));
}

module.exports = { maxValueAfterReverse };
