function heightChecker(heights) {
  const expected = [...heights].sort((a, b) => a - b);
  return heights.filter((h, i) => h !== expected[i]).length;
}

module.exports = { heightChecker };
