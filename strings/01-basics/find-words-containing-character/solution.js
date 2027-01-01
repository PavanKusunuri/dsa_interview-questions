function findWordsContaining(words, x) {
  return words.map((_, i) => i).filter((i) => words[i].includes(x));
}

module.exports = { findWordsContaining };
