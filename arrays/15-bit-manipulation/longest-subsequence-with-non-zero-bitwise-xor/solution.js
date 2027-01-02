function longestSubsequence(nums) {
  if (nums.reduce((a, b) => a ^ b)) return nums.length;
  return nums.some((x) => x) ? nums.length - 1 : 0;
}

module.exports = { longestSubsequence };
