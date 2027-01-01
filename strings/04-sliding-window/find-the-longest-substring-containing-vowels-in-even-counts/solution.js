function findTheLongestSubstring(s) {
  const first = new Map([[0, -1]]);
  let mask = 0;
  let best = 0;
  for (let i = 0; i < s.length; i++) {
    const v = 'aeiou'.indexOf(s[i]);
    if (v >= 0) mask ^= 1 << v;
    if (!first.has(mask)) first.set(mask, i);
    best = Math.max(best, i - first.get(mask));
  }
  return best;
}

module.exports = { findTheLongestSubstring };
