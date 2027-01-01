function checkAlmostEquivalent(word1, word2) {
  const count = {};
  for (const c of word1) count[c] = (count[c] ?? 0) + 1;
  for (const c of word2) count[c] = (count[c] ?? 0) - 1;
  return Object.values(count).every((v) => Math.abs(v) <= 3);
}

module.exports = { checkAlmostEquivalent };
