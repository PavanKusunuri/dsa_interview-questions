function maxScore(prices) {
  const total = new Map();
  let best = 0;
  prices.forEach((p, i) => {
    const sum = (total.get(p - i) ?? 0) + p;
    total.set(p - i, sum);
    best = Math.max(best, sum);
  });
  return best;
}

module.exports = { maxScore };
