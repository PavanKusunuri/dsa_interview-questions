function mostWordsFound(sentences) {
  return Math.max(...sentences.map((s) => s.split(' ').length));
}

module.exports = { mostWordsFound };
