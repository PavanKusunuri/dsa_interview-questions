function maximumProduct(nums) {
  const s = [...nums].sort((a, b) => a - b);
  const n = s.length;
  return Math.max(s[n - 1] * s[n - 2] * s[n - 3], s[0] * s[1] * s[n - 1]);
}

module.exports = { maximumProduct };
