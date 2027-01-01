function removePalindromeSub(s) {
  if (!s) return 0;
  return s === [...s].reverse().join('') ? 1 : 2;
}

module.exports = { removePalindromeSub };
