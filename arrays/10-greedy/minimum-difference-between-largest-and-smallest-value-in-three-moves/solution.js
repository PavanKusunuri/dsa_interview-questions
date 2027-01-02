function minDifference(nums) {
  if (nums.length <= 4) return 0;
  const s = [...nums].sort((a, b) => a - b);
  return Math.min(...[0, 1, 2, 3].map((i) => s[s.length - 4 + i] - s[i]));
}

module.exports = { minDifference };
