function topKFrequent(words, k) {
  const count = new Map();
  for (const w of words) count.set(w, (count.get(w) ?? 0) + 1);
  return [...count.keys()]
    .sort((a, b) => count.get(b) - count.get(a) || (a < b ? -1 : 1))
    .slice(0, k);
}

module.exports = { topKFrequent };
