function numSpecialEquivGroups(words) {
  const signature = (w) =>
    [0, 1].map((p) => [...w].filter((_, i) => i % 2 === p).sort().join('')).join('|');
  return new Set(words.map(signature)).size;
}

module.exports = { numSpecialEquivGroups };
