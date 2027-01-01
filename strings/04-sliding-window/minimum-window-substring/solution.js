function minWindow(s, t) {
  const need = {};
  for (const c of t) need[c] = (need[c] ?? 0) + 1;
  let missing = t.length;
  let left = 0;
  let bestStart = 0;
  let bestLength = Infinity;
  for (let right = 0; right < s.length; right++) {
    const c = s[right];
    if (need[c] > 0) missing--;
    need[c] = (need[c] ?? 0) - 1;
    while (missing === 0) {
      if (right - left + 1 < bestLength) {
        bestStart = left;
        bestLength = right - left + 1;
      }
      const out = s[left++];
      need[out]++;
      if (need[out] > 0) missing++;
    }
  }
  return bestLength === Infinity ? '' : s.slice(bestStart, bestStart + bestLength);
}

module.exports = { minWindow };
