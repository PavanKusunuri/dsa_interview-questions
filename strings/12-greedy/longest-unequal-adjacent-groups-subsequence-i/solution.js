function getLongestSubsequence(words, groups) {
  return words.filter((_, i) => i === 0 || groups[i] !== groups[i - 1]);
}

module.exports = { getLongestSubsequence };
