function minimumAverage(nums) {
  const s = [...nums].sort((a, b) => a - b);
  let best = Infinity;
  for (let i = 0; i < s.length / 2; i++) best = Math.min(best, (s[i] + s[s.length - 1 - i]) / 2);
  return best;
}

module.exports = { minimumAverage };
