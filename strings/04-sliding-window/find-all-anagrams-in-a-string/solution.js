function findAnagrams(s, p) {
  const need = {};
  for (const c of p) need[c] = (need[c] ?? 0) + 1;
  let missing = p.length;
  const result = [];
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (need[c] > 0) missing--;
    need[c] = (need[c] ?? 0) - 1;
    if (i >= p.length) {
      const out = s[i - p.length];
      need[out]++;
      if (need[out] > 0) missing++;
    }
    if (missing === 0) result.push(i - p.length + 1);
  }
  return result;
}

module.exports = { findAnagrams };
