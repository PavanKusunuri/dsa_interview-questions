function maxFreq(s, maxLetters, minSize, maxSize) {
  const count = new Map();
  let best = 0;
  for (let i = 0; i + minSize <= s.length; i++) {
    const part = s.slice(i, i + minSize);
    if (new Set(part).size > maxLetters) continue;
    count.set(part, (count.get(part) ?? 0) + 1);
    best = Math.max(best, count.get(part));
  }
  return best;
}

module.exports = { maxFreq };
