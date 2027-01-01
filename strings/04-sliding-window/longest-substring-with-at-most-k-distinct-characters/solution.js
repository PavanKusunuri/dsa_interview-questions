function lengthOfLongestSubstringKDistinct(s, k) {
  const count = new Map();
  let left = 0;
  let best = 0;
  for (let right = 0; right < s.length; right++) {
    count.set(s[right], (count.get(s[right]) ?? 0) + 1);
    while (count.size > k) {
      const out = s[left++];
      count.set(out, count.get(out) - 1);
      if (!count.get(out)) count.delete(out);
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
}

module.exports = { lengthOfLongestSubstringKDistinct };
