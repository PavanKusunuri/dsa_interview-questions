function generateSentences(synonyms, text) {
  const parent = new Map();
  const find = (x) => {
    if (!parent.has(x)) parent.set(x, x);
    while (parent.get(x) !== x) {
      parent.set(x, parent.get(parent.get(x)));
      x = parent.get(x);
    }
    return x;
  };
  for (const [a, b] of synonyms) parent.set(find(a), find(b));
  const groups = new Map();
  for (const word of [...parent.keys()]) {
    const root = find(word);
    if (!groups.has(root)) groups.set(root, []);
    groups.get(root).push(word);
  }
  let sentences = [''];
  for (const word of text.split(' ')) {
    const choices = parent.has(word) ? groups.get(find(word)) : [word];
    sentences = sentences.flatMap((s) => choices.map((c) => (s ? `${s} ${c}` : c)));
  }
  return sentences.sort();
}

module.exports = { generateSentences };
