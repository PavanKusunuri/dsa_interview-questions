function minimumDeletionsKSpecial(word, k) {
  const count = {};
  for (const c of word) count[c] = (count[c] ?? 0) + 1;
  const freq = Object.values(count);
  return Math.min(
    ...freq.map((low) => freq.reduce((t, f) => t + (f < low ? f : Math.max(0, f - low - k)), 0))
  );
}

module.exports = { minimumDeletionsKSpecial };
