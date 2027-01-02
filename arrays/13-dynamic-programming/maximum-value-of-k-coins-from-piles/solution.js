function maxValueOfCoins(piles, k) {
  const best = new Array(k + 1).fill(0);
  for (const pile of piles) {
    for (let total = k; total > 0; total--) {
      let sum = 0;
      for (let take = 1; take <= Math.min(total, pile.length); take++) {
        sum += pile[take - 1];
        best[total] = Math.max(best[total], best[total - take] + sum);
      }
    }
  }
  return best[k];
}

module.exports = { maxValueOfCoins };
