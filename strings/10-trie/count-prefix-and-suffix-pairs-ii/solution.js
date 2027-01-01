function countPrefixSuffixPairs(words) {
  const root = { next: new Map(), end: 0 };
  let total = 0;
  for (const w of words) {
    let node = root;
    for (let i = 0; i < w.length; i++) {
      const pair = w[i] + w[w.length - 1 - i];
      if (!node.next.has(pair)) node.next.set(pair, { next: new Map(), end: 0 });
      node = node.next.get(pair);
      total += node.end;
    }
    node.end++;
  }
  return total;
}

module.exports = { countPrefixSuffixPairs };
