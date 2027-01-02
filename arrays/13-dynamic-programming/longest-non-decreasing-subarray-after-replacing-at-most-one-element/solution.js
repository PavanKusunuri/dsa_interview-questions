function longestSubarray(nums) {
  const n = nums.length;
  const left = new Array(n).fill(1);
  const right = new Array(n).fill(1);
  for (let i = 1; i < n; i++) if (nums[i] >= nums[i - 1]) left[i] = left[i - 1] + 1;
  for (let i = n - 2; i >= 0; i--) if (nums[i] <= nums[i + 1]) right[i] = right[i + 1] + 1;
  let best = 1;
  for (let i = 0; i < n; i++) {
    const before = i ? left[i - 1] : 0;
    const after = i + 1 < n ? right[i + 1] : 0;
    best = Math.max(best, before + 1, after + 1);
    if (i && i + 1 < n && nums[i - 1] <= nums[i + 1]) best = Math.max(best, before + 1 + after);
  }
  return best;
}

module.exports = { longestSubarray };
