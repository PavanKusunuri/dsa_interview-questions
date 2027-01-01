function findAndReplacePattern(words, pattern) {
  const shape = (w) => {
    const first = new Map();
    return [...w]
      .map((c) => {
        if (!first.has(c)) first.set(c, first.size);
        return first.get(c);
      })
      .join(',');
  };
  const target = shape(pattern);
  return words.filter((w) => shape(w) === target);
}

module.exports = { findAndReplacePattern };
