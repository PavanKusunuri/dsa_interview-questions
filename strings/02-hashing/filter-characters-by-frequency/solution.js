function filterCharacters(s, k) {
  const count = new Map();
  for (const c of s) count.set(c, (count.get(c) ?? 0) + 1);
  return [...s].filter((c) => count.get(c) < k).join('');
}

module.exports = { filterCharacters };
