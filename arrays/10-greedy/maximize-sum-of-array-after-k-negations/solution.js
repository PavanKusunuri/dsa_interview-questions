function largestSumAfterKNegations(nums, k) {
  const s = [...nums].sort((a, b) => a - b);
  for (let i = 0; i < s.length && k && s[i] < 0; i++, k--) s[i] = -s[i];
  const total = s.reduce((a, b) => a + b, 0);
  return k % 2 ? total - 2 * Math.min(...s) : total;
}

module.exports = { largestSumAfterKNegations };
