function mergeAlternately(word1, word2) {
  let result = '';
  for (let i = 0; i < Math.max(word1.length, word2.length); i++) {
    result += (word1[i] ?? '') + (word2[i] ?? '');
  }
  return result;
}

module.exports = { mergeAlternately };
