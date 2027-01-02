function longestWordWithPrefixes(words) {
  const good = new Set(['']);
  let best = '';
  const sorted = [...words].sort((a, b) => a.length - b.length || (a < b ? -1 : 1));
  for (const word of sorted) {
    if (!good.has(word.slice(0, -1))) continue;
    good.add(word);
    if (word.length > best.length) best = word;
  }
  return best;
}

module.exports = { longestWordWithPrefixes };
