function findRelativeRanks(score) {
  const medals = ['Gold Medal', 'Silver Medal', 'Bronze Medal'];
  const result = new Array(score.length);
  score
    .map((_, i) => i)
    .sort((a, b) => score[b] - score[a])
    .forEach((i, place) => (result[i] = medals[place] ?? String(place + 1)));
  return result;
}

module.exports = { findRelativeRanks };
