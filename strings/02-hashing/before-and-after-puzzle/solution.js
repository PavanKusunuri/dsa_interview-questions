function beforeAndAfterPuzzles(phrases) {
  const starting = new Map();
  phrases.forEach((phrase, i) => {
    const first = phrase.split(' ')[0];
    if (!starting.has(first)) starting.set(first, []);
    starting.get(first).push(i);
  });
  const result = new Set();
  phrases.forEach((phrase, i) => {
    const words = phrase.split(' ');
    const last = words[words.length - 1];
    for (const j of starting.get(last) ?? []) {
      if (i !== j) result.add(phrase + phrases[j].slice(last.length));
    }
  });
  return [...result].sort();
}

module.exports = { beforeAndAfterPuzzles };
