function maxRotateFunction(nums) {
  const n = nums.length;
  const total = nums.reduce((a, b) => a + b, 0);
  let current = nums.reduce((sum, x, i) => sum + i * x, 0);
  let best = current;
  for (let i = n - 1; i > 0; i--) {
    current += total - n * nums[i];
    best = Math.max(best, current);
  }
  return best;
}

module.exports = { maxRotateFunction };
