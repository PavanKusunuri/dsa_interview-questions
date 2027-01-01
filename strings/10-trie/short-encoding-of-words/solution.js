function minimumLengthEncoding(words) {
  const keep = new Set(words);
  for (const word of words) {
    for (let i = 1; i < word.length; i++) keep.delete(word.slice(i));
  }
  return [...keep].reduce((sum, w) => sum + w.length + 1, 0);
}

module.exports = { minimumLengthEncoding };
