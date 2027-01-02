function sortFeatures(features, responses) {
  const count = new Map();
  for (const response of responses) {
    for (const word of new Set(response.split(' '))) count.set(word, (count.get(word) ?? 0) + 1);
  }
  return [...features].sort((a, b) => (count.get(b) ?? 0) - (count.get(a) ?? 0));
}

module.exports = { sortFeatures };
