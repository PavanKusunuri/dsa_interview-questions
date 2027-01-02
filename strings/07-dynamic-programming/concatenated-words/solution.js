function findAllConcatenatedWordsInADict(words) {
  const dictionary = new Set(words);
  return words.filter((word) => {
    const n = word.length;
    const ok = [true, ...new Array(n).fill(false)];
    for (let i = 1; i <= n; i++) {
      for (let j = i < n ? 0 : 1; j < i && !ok[i]; j++) {
        ok[i] = ok[j] && dictionary.has(word.slice(j, i));
      }
    }
    return n > 0 && ok[n];
  });
}

module.exports = { findAllConcatenatedWordsInADict };
