function sumPrefixScores(words) {
  const root = { count: 0, next: new Map() };
  for (const word of words) {
    let node = root;
    for (const c of word) {
      if (!node.next.has(c)) node.next.set(c, { count: 0, next: new Map() });
      node = node.next.get(c);
      node.count++;
    }
  }
  return words.map((word) => {
    let node = root;
    let total = 0;
    for (const c of word) {
      node = node.next.get(c);
      total += node.count;
    }
    return total;
  });
}

module.exports = { sumPrefixScores };
