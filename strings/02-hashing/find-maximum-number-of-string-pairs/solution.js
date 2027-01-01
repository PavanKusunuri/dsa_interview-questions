function maximumNumberOfStringPairs(words) {
  const seen = new Set();
  let pairs = 0;
  for (const w of words) {
    if (seen.has([...w].reverse().join(''))) pairs++;
    seen.add(w);
  }
  return pairs;
}

module.exports = { maximumNumberOfStringPairs };
