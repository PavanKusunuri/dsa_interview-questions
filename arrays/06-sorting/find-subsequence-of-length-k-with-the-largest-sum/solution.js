function maxSubsequence(nums, k) {
  const chosen = nums
    .map((_, i) => i)
    .sort((a, b) => nums[b] - nums[a])
    .slice(0, k)
    .sort((a, b) => a - b);
  return chosen.map((i) => nums[i]);
}

module.exports = { maxSubsequence };
