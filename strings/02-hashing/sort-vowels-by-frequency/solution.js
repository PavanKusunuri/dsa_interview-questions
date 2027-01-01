function sortVowelsByFrequency(s) {
  const count = new Map();
  for (const c of s) if ('aeiou'.includes(c)) count.set(c, (count.get(c) ?? 0) + 1);
  const order = [...count].sort((a, b) => b[1] - a[1]).map(([c, v]) => c.repeat(v)).join('');
  let next = 0;
  return [...s].map((c) => ('aeiou'.includes(c) ? order[next++] : c)).join('');
}

module.exports = { sortVowelsByFrequency };
