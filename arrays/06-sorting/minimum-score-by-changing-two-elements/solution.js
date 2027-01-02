function minimizeSum(nums) {
  const s = [...nums].sort((a, b) => a - b);
  const n = s.length;
  return Math.min(s[n - 3] - s[0], s[n - 2] - s[1], s[n - 1] - s[2]);
}

module.exports = { minimizeSum };
