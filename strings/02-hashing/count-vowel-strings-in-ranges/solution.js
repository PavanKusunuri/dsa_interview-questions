function vowelStringsInRanges(words, queries) {
  const prefix = [0];
  for (const w of words) {
    const good = 'aeiou'.includes(w[0]) && 'aeiou'.includes(w[w.length - 1]);
    prefix.push(prefix[prefix.length - 1] + (good ? 1 : 0));
  }
  return queries.map(([l, r]) => prefix[r + 1] - prefix[l]);
}

module.exports = { vowelStringsInRanges };
