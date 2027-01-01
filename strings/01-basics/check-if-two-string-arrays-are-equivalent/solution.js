function arrayStringsAreEqual(word1, word2) {
  function* chars(words) {
    for (const word of words) yield* word;
  }
  const a = chars(word1);
  const b = chars(word2);
  while (true) {
    const x = a.next();
    const y = b.next();
    if (x.value !== y.value) return false;
    if (x.done) return true;
  }
}

module.exports = { arrayStringsAreEqual };
