function maximumLengthSubstring(s) {
  const count = {};
  let left = 0;
  let best = 0;
  for (let right = 0; right < s.length; right++) {
    const c = s[right];
    count[c] = (count[c] ?? 0) + 1;
    while (count[c] > 2) count[s[left++]]--;
    best = Math.max(best, right - left + 1);
  }
  return best;
}

module.exports = { maximumLengthSubstring };
