function isPrefixOfWord(sentence, searchWord) {
  const i = sentence.split(' ').findIndex((w) => w.startsWith(searchWord));
  return i < 0 ? -1 : i + 1;
}

module.exports = { isPrefixOfWord };
