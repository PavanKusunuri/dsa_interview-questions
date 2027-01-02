function areSentencesSimilar(sentence1, sentence2, similarPairs) {
  if (sentence1.length !== sentence2.length) return false;
  const known = new Set(similarPairs.flatMap(([a, b]) => [`${a} ${b}`, `${b} ${a}`]));
  return sentence1.every((a, i) => a === sentence2[i] || known.has(`${a} ${sentence2[i]}`));
}

module.exports = { areSentencesSimilar };
