function areOccurrencesEqual(s) {
  const count = {};
  for (const c of s) count[c] = (count[c] ?? 0) + 1;
  return new Set(Object.values(count)).size === 1;
}

module.exports = { areOccurrencesEqual };
