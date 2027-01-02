function maxProductDifference(nums) {
  const s = [...nums].sort((a, b) => a - b);
  return s[s.length - 1] * s[s.length - 2] - s[0] * s[1];
}

module.exports = { maxProductDifference };
