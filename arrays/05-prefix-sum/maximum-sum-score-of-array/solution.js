function maximumSumScore(nums) {
  const total = nums.reduce((a, b) => a + b, 0);
  let prefix = 0;
  let best = -Infinity;
  for (const x of nums) {
    const suffix = total - prefix;
    prefix += x;
    best = Math.max(best, prefix, suffix);
  }
  return best;
}

module.exports = { maximumSumScore };
