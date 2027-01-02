function maximumBobPoints(numArrows, aliceArrows) {
  let bestScore = -1;
  let best = [];
  for (let mask = 0; mask < 1 << 12; mask++) {
    const bob = aliceArrows.map((a, k) => ((mask >> k) & 1 ? a + 1 : 0));
    const used = bob.reduce((a, b) => a + b, 0);
    const score = bob.reduce((total, v, k) => total + (v ? k : 0), 0);
    if (used <= numArrows && score > bestScore) {
      bob[0] += numArrows - used;
      bestScore = score;
      best = bob;
    }
  }
  return best;
}

module.exports = { maximumBobPoints };
