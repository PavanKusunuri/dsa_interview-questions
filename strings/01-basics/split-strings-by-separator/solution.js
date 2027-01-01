function splitWordsBySeparator(words, separator) {
  return words.flatMap((w) => w.split(separator)).filter(Boolean);
}

module.exports = { splitWordsBySeparator };
