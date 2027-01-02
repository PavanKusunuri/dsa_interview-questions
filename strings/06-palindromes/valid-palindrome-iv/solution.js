function makePalindrome(s) {
  let mismatches = 0;
  for (let i = 0; i < s.length >> 1; i++) if (s[i] !== s[s.length - 1 - i]) mismatches++;
  return mismatches <= 2;
}

module.exports = { makePalindrome };
