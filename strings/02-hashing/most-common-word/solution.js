function mostCommonWord(paragraph, banned) {
  const blocked = new Set(banned);
  const count = new Map();
  let best = '';
  for (const w of paragraph.toLowerCase().match(/[a-z]+/g)) {
    if (blocked.has(w)) continue;
    count.set(w, (count.get(w) ?? 0) + 1);
    if (!best || count.get(w) > count.get(best)) best = w;
  }
  return best;
}

module.exports = { mostCommonWord };
