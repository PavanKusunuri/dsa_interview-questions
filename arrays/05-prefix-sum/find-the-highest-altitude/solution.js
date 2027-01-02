function largestAltitude(gain) {
  let height = 0;
  let best = 0;
  for (const g of gain) {
    height += g;
    best = Math.max(best, height);
  }
  return best;
}

module.exports = { largestAltitude };
