function longestCommonPrefix(s, t) {
  let i = 0;
  let j = 0;
  let skipped = false;
  while (i < s.length && j < t.length) {
    if (s[i] === t[j]) {
      i++;
      j++;
    } else if (!skipped) {
      i++;
      skipped = true;
    } else break;
  }
  return j;
}

module.exports = { longestCommonPrefix };
