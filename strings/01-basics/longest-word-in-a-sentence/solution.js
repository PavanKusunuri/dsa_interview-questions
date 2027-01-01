function longestWord(sentence) {
  const words = sentence.match(/[A-Za-z0-9]+/g) ?? [];
  return words.reduce((best, word) => (word.length > best.length ? word : best), '');
}

module.exports = { longestWord };
