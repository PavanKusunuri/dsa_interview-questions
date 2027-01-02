function smallestRangeII(nums, k) {
  const s = [...nums].sort((a, b) => a - b);
  const last = s[s.length - 1];
  let best = last - s[0];
  for (let i = 0; i + 1 < s.length; i++) {
    best = Math.min(best, Math.max(last - k, s[i] + k) - Math.min(s[0] + k, s[i + 1] - k));
  }
  return best;
}

module.exports = { smallestRangeII };
