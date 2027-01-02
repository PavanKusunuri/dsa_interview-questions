function maximizeExpressionOfThree(nums) {
  const s = [...nums].sort((a, b) => a - b);
  return s[s.length - 1] + s[s.length - 2] - s[0];
}

module.exports = { maximizeExpressionOfThree };
