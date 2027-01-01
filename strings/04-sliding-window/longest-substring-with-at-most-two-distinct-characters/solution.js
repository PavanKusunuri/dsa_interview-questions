function lengthOfLongestSubstringTwoDistinct(s) {
  const last = new Map();
  let left = 0;
  let best = 0;
  for (let right = 0; right < s.length; right++) {
    last.set(s[right], right);
    if (last.size > 2) {
      const [char, index] = [...last].reduce((a, b) => (a[1] < b[1] ? a : b));
      last.delete(char);
      left = index + 1;
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
}

module.exports = { lengthOfLongestSubstringTwoDistinct };
