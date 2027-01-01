function countCharacters(words, chars) {
  const tally = (s) => [...s].reduce((m, c) => m.set(c, (m.get(c) ?? 0) + 1), new Map());
  const have = tally(chars);
  return words
    .filter((w) => [...tally(w)].every(([c, n]) => (have.get(c) ?? 0) >= n))
    .reduce((sum, w) => sum + w.length, 0);
}

module.exports = { countCharacters };
