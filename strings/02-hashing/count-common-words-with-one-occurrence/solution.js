function countCommonOnce(words1, words2) {
  const once = (words) => {
    const count = new Map();
    for (const w of words) count.set(w, (count.get(w) ?? 0) + 1);
    return new Set([...count].filter(([, n]) => n === 1).map(([w]) => w));
  };
  const second = once(words2);
  return [...once(words1)].filter((w) => second.has(w)).length;
}

module.exports = { countCommonOnce };
