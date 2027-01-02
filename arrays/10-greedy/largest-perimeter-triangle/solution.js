function largestPerimeter(nums) {
  const s = [...nums].sort((a, b) => b - a);
  for (let i = 0; i + 2 < s.length; i++) {
    if (s[i + 1] + s[i + 2] > s[i]) return s[i] + s[i + 1] + s[i + 2];
  }
  return 0;
}

module.exports = { largestPerimeter };
