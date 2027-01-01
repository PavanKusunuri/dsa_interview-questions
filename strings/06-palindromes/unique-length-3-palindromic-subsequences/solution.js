function countPalindromicSubsequence(s) {
  let total = 0;
  for (const c of new Set(s)) {
    total += new Set(s.slice(s.indexOf(c) + 1, s.lastIndexOf(c))).size;
  }
  return total;
}

module.exports = { countPalindromicSubsequence };
