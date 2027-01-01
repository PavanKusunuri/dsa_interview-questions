function minSortOperations(s) {
  const sorted = [...s].sort();
  if (sorted.join('') === s) return 0;
  if (s.length === 2) return -1;
  const low = sorted[0];
  const high = sorted[sorted.length - 1];
  if (s[0] === low || s[s.length - 1] === high) return 1;
  return !s.slice(0, -1).includes(low) && !s.slice(1).includes(high) ? 3 : 2;
}

module.exports = { minSortOperations };
