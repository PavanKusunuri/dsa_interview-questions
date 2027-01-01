function similarPairs(words) {
  const seen = new Map();
  let total = 0;
  for (const w of words) {
    let key = 0;
    for (const c of w) key |= 1 << (c.charCodeAt(0) - 97);
    total += seen.get(key) ?? 0;
    seen.set(key, (seen.get(key) ?? 0) + 1);
  }
  return total;
}

module.exports = { similarPairs };
