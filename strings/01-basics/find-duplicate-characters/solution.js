function findDuplicates(s) {
  const count = new Map();
  for (const c of s) count.set(c, (count.get(c) ?? 0) + 1);
  return [...count].filter(([, n]) => n > 1).map(([c]) => c);
}

module.exports = { findDuplicates };
