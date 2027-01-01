function uncommonFromSentences(s1, s2) {
  const count = new Map();
  for (const w of `${s1} ${s2}`.split(' ')) count.set(w, (count.get(w) ?? 0) + 1);
  return [...count.keys()].filter((w) => count.get(w) === 1);
}

module.exports = { uncommonFromSentences };
