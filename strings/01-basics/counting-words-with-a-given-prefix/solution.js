function prefixCount(words, pref) {
  return words.filter((w) => w.startsWith(pref)).length;
}

module.exports = { prefixCount };
