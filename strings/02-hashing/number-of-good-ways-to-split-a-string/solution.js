function numSplits(s) {
  let seen = new Set();
  const prefix = [...s].map((c) => seen.add(c).size);
  seen = new Set();
  let ways = 0;
  for (let i = s.length - 1; i > 0; i--) {
    if (seen.add(s[i]).size === prefix[i - 1]) ways++;
  }
  return ways;
}

module.exports = { numSplits };
