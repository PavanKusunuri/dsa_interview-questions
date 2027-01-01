function countPrefixes(words, s) {
  return words.filter((w) => s.startsWith(w)).length;
}

module.exports = { countPrefixes };
