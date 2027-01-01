function characterReplacement(s, k) {
  const count = {};
  let left = 0;
  let most = 0;
  for (let right = 0; right < s.length; right++) {
    count[s[right]] = (count[s[right]] ?? 0) + 1;
    most = Math.max(most, count[s[right]]);
    if (right - left + 1 - most > k) count[s[left++]]--;
  }
  return s.length - left;
}

module.exports = { characterReplacement };
