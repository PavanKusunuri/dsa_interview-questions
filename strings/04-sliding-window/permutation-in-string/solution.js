function checkInclusion(s1, s2) {
  const need = {};
  for (const c of s1) need[c] = (need[c] ?? 0) + 1;
  let missing = s1.length;
  for (let i = 0; i < s2.length; i++) {
    const c = s2[i];
    if (need[c] > 0) missing--;
    need[c] = (need[c] ?? 0) - 1;
    if (i >= s1.length) {
      const out = s2[i - s1.length];
      need[out]++;
      if (need[out] > 0) missing++;
    }
    if (missing === 0) return true;
  }
  return false;
}

module.exports = { checkInclusion };
