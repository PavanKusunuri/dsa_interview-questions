function maximumTop(nums, k) {
  const n = nums.length;
  if (n === 1 && k % 2) return -1;
  let best = -1;
  for (let i = 0; i < Math.min(n, k - 1); i++) best = Math.max(best, nums[i]);
  if (k < n) best = Math.max(best, nums[k]);
  return best;
}

module.exports = { maximumTop };
