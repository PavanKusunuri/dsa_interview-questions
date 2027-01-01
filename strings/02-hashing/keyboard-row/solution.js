function findWords(words) {
  return words.filter((w) => /^([qwertyuiop]+|[asdfghjkl]+|[zxcvbnm]+)$/i.test(w));
}

module.exports = { findWords };
