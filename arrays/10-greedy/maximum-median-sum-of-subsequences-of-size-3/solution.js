function maximumMedianSum(nums) {
  const s = [...nums].sort((a, b) => b - a);
  let total = 0;
  for (let i = 1; i < (2 * s.length) / 3; i += 2) total += s[i];
  return total;
}

module.exports = { maximumMedianSum };
