function longestCommonPrefix(strs) {
  if (strs.length === 0) return '';
  for (let i = 0; i < strs[0].length; i++) {
    for (const word of strs) {
      if (word[i] !== strs[0][i]) return strs[0].slice(0, i);
    }
  }
  return strs[0];
}

module.exports = { longestCommonPrefix };
