function balancedString(s) {
  const outside = { Q: 0, W: 0, E: 0, R: 0 };
  for (const c of s) outside[c]++;
  const limit = s.length / 4;
  const ok = () => Object.values(outside).every((n) => n <= limit);
  if (ok()) return 0;
  let best = s.length;
  let left = 0;
  for (let right = 0; right < s.length; right++) {
    outside[s[right]]--;
    while (left <= right && ok()) {
      best = Math.min(best, right - left + 1);
      outside[s[left++]]++;
    }
  }
  return best;
}

module.exports = { balancedString };
