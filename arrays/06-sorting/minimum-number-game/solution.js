function numberGame(nums) {
  const s = [...nums].sort((a, b) => a - b);
  return s.map((_, i) => s[i ^ 1]);
}

module.exports = { numberGame };
