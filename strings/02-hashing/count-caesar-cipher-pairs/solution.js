function countCaesarPairs(words) {
  const seen = new Map();
  let total = 0;
  for (const w of words) {
    const key = [...w].map((c) => (c.charCodeAt(0) - w.charCodeAt(0) + 26) % 26).join(',');
    total += seen.get(key) ?? 0;
    seen.set(key, (seen.get(key) ?? 0) + 1);
  }
  return total;
}

module.exports = { countCaesarPairs };
