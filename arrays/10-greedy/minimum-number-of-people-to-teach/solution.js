function minimumTeachings(n, languages, friendships) {
  const known = languages.map((l) => new Set(l));
  const stuck = new Set();
  for (const [u, v] of friendships) {
    if (![...known[u - 1]].some((lang) => known[v - 1].has(lang))) stuck.add(u - 1).add(v - 1);
  }
  const count = new Array(n + 1).fill(0);
  for (const u of stuck) for (const lang of known[u]) count[lang]++;
  return stuck.size - Math.max(...count);
}

module.exports = { minimumTeachings };
