function minIncrease(nums) {
  const n = nums.length;
  const cost = (i) => Math.max(0, Math.max(nums[i - 1], nums[i + 1]) + 1 - nums[i]);
  let current = 0;
  for (let i = 1; i < n - 1 - (n % 2 ? 0 : 1); i += 2) current += cost(i);
  if (n % 2) return current;
  let best = current;
  for (let i = n - 3; i > 0; i -= 2) {
    current += cost(i + 1) - cost(i);
    best = Math.min(best, current);
  }
  return best;
}

module.exports = { minIncrease };
