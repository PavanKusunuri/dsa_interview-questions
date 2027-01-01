function makeSmallestPalindrome(s) {
  return [...s].map((c, i) => (c < s[s.length - 1 - i] ? c : s[s.length - 1 - i])).join('');
}

module.exports = { makeSmallestPalindrome };
