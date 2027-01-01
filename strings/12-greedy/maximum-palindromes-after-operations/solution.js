function maxPalindromesAfterOperations(words) {
  const seen = {};
  for (const c of words.join('')) seen[c] = (seen[c] ?? 0) + 1;
  let pairs = Object.values(seen).reduce((a, v) => a + (v >> 1), 0);
  let count = 0;
  for (const length of words.map((w) => w.length).sort((a, b) => a - b)) {
    pairs -= length >> 1;
    if (pairs < 0) break;
    count++;
  }
  return count;
}

module.exports = { maxPalindromesAfterOperations };
