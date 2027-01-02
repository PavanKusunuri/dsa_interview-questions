function minPairSum(nums) {
  const s = [...nums].sort((a, b) => a - b);
  let best = 0;
  for (let i = 0; i < s.length / 2; i++) best = Math.max(best, s[i] + s[s.length - 1 - i]);
  return best;
}

module.exports = { minPairSum };
