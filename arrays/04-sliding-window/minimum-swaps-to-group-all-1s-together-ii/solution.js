function minSwaps(nums) {
  const n = nums.length;
  const ones = nums.reduce((a, b) => a + b, 0);
  let window = 0;
  for (let i = 0; i < ones; i++) window += nums[i];
  let best = window;
  for (let i = ones; i < n + ones; i++) {
    window += nums[i % n] - nums[(i - ones) % n];
    best = Math.max(best, window);
  }
  return ones - best;
}

module.exports = { minSwaps };
