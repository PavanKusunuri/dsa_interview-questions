function spellchecker(wordlist, queries) {
  const mask = (w) => w.toLowerCase().replace(/[aeiou]/g, '*');
  const exact = new Set(wordlist);
  const lower = new Map();
  const masked = new Map();
  for (const word of wordlist) {
    if (!lower.has(word.toLowerCase())) lower.set(word.toLowerCase(), word);
    if (!masked.has(mask(word))) masked.set(mask(word), word);
  }
  return queries.map((q) =>
    exact.has(q) ? q : lower.get(q.toLowerCase()) ?? masked.get(mask(q)) ?? ''
  );
}

module.exports = { spellchecker };
