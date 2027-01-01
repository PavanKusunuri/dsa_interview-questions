function longestSubsequenceAtMostK(s, k) {
  let value = 0;
  let length = 0;
  for (let i = s.length - 1; i >= 0; i--) {
    if (s[i] === '0') length++;
    else if (length < 31 && value + 2 ** length <= k) {
      value += 2 ** length;
      length++;
    }
  }
  return length;
}

module.exports = { longestSubsequenceAtMostK };
