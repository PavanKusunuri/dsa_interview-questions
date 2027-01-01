function canMakeSubsequence(str1, str2) {
  let j = 0;
  for (const c of str1) {
    if (j < str2.length && (str2.charCodeAt(j) - c.charCodeAt(0) + 26) % 26 <= 1) j++;
  }
  return j === str2.length;
}

module.exports = { canMakeSubsequence };
