function areSentencesSimilar(sentence1, sentence2, similarPairs) {
  const parent = new Map();
  const find = (x) => {
    if (!parent.has(x)) parent.set(x, x);
    while (parent.get(x) !== x) {
      parent.set(x, parent.get(parent.get(x)));
      x = parent.get(x);
    }
    return x;
  };
  for (const [a, b] of similarPairs) parent.set(find(a), find(b));
  return (
    sentence1.length === sentence2.length && sentence1.every((w, i) => find(w) === find(sentence2[i]))
  );
}

module.exports = { areSentencesSimilar };
