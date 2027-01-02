function maxScore(cardPoints, k) {
  let total = 0;
  for (let i = 0; i < k; i++) total += cardPoints[i];
  let best = total;
  for (let i = 1; i <= k; i++) {
    total += cardPoints[cardPoints.length - i] - cardPoints[k - i];
    best = Math.max(best, total);
  }
  return best;
}

module.exports = { maxScore };
