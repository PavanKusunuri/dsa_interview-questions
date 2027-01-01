function frequencySort(s) {
  const count = new Map();
  for (const c of s) count.set(c, (count.get(c) ?? 0) + 1);
  return [...count]
    .sort(([a, x], [b, y]) => y - x || (a < b ? -1 : 1))
    .map(([c, n]) => c.repeat(n))
    .join('');
}

module.exports = { frequencySort };
