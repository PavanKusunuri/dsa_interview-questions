function lastNonEmptyString(s) {
  const count = new Map();
  const last = new Map();
  for (let i = 0; i < s.length; i++) {
    count.set(s[i], (count.get(s[i]) ?? 0) + 1);
    last.set(s[i], i);
  }
  const top = Math.max(...count.values());
  return [...count.keys()]
    .filter((c) => count.get(c) === top)
    .map((c) => last.get(c))
    .sort((a, b) => a - b)
    .map((i) => s[i])
    .join('');
}

module.exports = { lastNonEmptyString };
