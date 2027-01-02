function canPartitionKSubsets(nums, k) {
  const total = nums.reduce((a, b) => a + b, 0);
  if (total % k) return false;
  const target = total / k;
  const fill = new Array(1 << nums.length).fill(-1);
  fill[0] = 0;
  for (let mask = 0; mask < fill.length; mask++) {
    if (fill[mask] < 0) continue;
    for (let i = 0; i < nums.length; i++) {
      const after = mask | (1 << i);
      if (after !== mask && fill[mask] + nums[i] <= target) fill[after] = (fill[mask] + nums[i]) % target;
    }
  }
  return fill[fill.length - 1] === 0;
}

module.exports = { canPartitionKSubsets };
