function findOcurrences(text, first, second) {
  const words = text.split(' ');
  return words.filter((_, i) => i >= 2 && words[i - 2] === first && words[i - 1] === second);
}

module.exports = { findOcurrences };
