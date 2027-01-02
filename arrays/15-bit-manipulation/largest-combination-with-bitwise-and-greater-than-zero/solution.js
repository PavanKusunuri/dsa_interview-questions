function largestCombination(candidates) {
  let best = 0;
  for (let bit = 0; bit < 24; bit++) {
    best = Math.max(best, candidates.reduce((total, x) => total + ((x >> bit) & 1), 0));
  }
  return best;
}

module.exports = { largestCombination };
