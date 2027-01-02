function longestSemiRepetitiveSubstring(s) {
  let left = 0;
  let pair = 0;
  let best = 1;
  for (let i = 1; i < s.length; i++) {
    if (s[i] === s[i - 1]) {
      left = pair;
      pair = i;
    }
    best = Math.max(best, i - left + 1);
  }
  return best;
}

module.exports = { longestSemiRepetitiveSubstring };
