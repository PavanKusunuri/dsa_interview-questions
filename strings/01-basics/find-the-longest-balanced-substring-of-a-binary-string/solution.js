function findTheLongestBalancedSubstring(s) {
  let best = 0;
  for (const [, zeros, ones] of s.matchAll(/(0+)(1+)/g)) {
    best = Math.max(best, 2 * Math.min(zeros.length, ones.length));
  }
  return best;
}

module.exports = { findTheLongestBalancedSubstring };
