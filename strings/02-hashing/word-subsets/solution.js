function wordSubsets(words1, words2) {
  const tally = (w) => {
    const count = {};
    for (const c of w) count[c] = (count[c] ?? 0) + 1;
    return count;
  };
  const need = {};
  for (const word of words2) {
    for (const [c, n] of Object.entries(tally(word))) need[c] = Math.max(need[c] ?? 0, n);
  }
  return words1.filter((word) => {
    const have = tally(word);
    return Object.entries(need).every(([c, n]) => (have[c] ?? 0) >= n);
  });
}

module.exports = { wordSubsets };
