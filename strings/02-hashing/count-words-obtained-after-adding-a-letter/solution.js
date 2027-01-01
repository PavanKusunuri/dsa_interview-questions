function wordCount(startWords, targetWords) {
  const bit = (c) => 1 << (c.charCodeAt(0) - 97);
  const mask = (w) => [...w].reduce((m, c) => m | bit(c), 0);
  const starts = new Set(startWords.map(mask));
  return targetWords.filter((w) => {
    const m = mask(w);
    return [...w].some((c) => starts.has(m ^ bit(c)));
  }).length;
}

module.exports = { wordCount };
