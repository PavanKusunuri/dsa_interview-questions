function stringIndices(wordsContainer, wordsQuery) {
  let shortest = 0;
  wordsContainer.forEach((w, i) => {
    if (w.length < wordsContainer[shortest].length) shortest = i;
  });
  const root = { best: shortest, next: new Map() };
  wordsContainer.forEach((word, i) => {
    let node = root;
    for (let p = word.length - 1; p >= 0; p--) {
      const c = word[p];
      if (!node.next.has(c)) node.next.set(c, { best: i, next: new Map() });
      node = node.next.get(c);
      if (word.length < wordsContainer[node.best].length) node.best = i;
    }
  });
  return wordsQuery.map((query) => {
    let node = root;
    for (let p = query.length - 1; p >= 0 && node.next.has(query[p]); p--) node = node.next.get(query[p]);
    return node.best;
  });
}

module.exports = { stringIndices };
