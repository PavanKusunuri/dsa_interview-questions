function minimumAverageDifference(nums) {
  const n = nums.length;
  const total = nums.reduce((a, b) => a + b, 0);
  let left = 0;
  let best = Infinity;
  let index = 0;
  for (let i = 0; i < n; i++) {
    left += nums[i];
    const right = i < n - 1 ? Math.floor((total - left) / (n - i - 1)) : 0;
    const difference = Math.abs(Math.floor(left / (i + 1)) - right);
    if (difference < best) {
      best = difference;
      index = i;
    }
  }
  return index;
}

module.exports = { minimumAverageDifference };
