function makeEqual(words) {
  const count = {};
  for (const c of words.join('')) count[c] = (count[c] ?? 0) + 1;
  return Object.values(count).every((v) => v % words.length === 0);
}

module.exports = { makeEqual };
