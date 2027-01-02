function maxScoreSightseeingPair(values) {
  let best = 0;
  let left = values[0];
  for (let j = 1; j < values.length; j++) {
    best = Math.max(best, left + values[j] - j);
    left = Math.max(left, values[j] + j);
  }
  return best;
}

module.exports = { maxScoreSightseeingPair };
