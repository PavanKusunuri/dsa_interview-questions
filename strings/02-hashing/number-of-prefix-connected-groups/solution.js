function prefixConnectedGroups(words, k) {
  const count = new Map();
  for (const w of words) {
    if (w.length < k) continue;
    const key = w.slice(0, k);
    count.set(key, (count.get(key) ?? 0) + 1);
  }
  return [...count.values()].filter((v) => v >= 2).length;
}

module.exports = { prefixConnectedGroups };
