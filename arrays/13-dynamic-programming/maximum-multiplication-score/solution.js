function maxScore(a, b) {
  const best = [-Infinity, -Infinity, -Infinity, -Infinity];
  for (const x of b) {
    for (let j = 3; j >= 0; j--) best[j] = Math.max(best[j], (j ? best[j - 1] : 0) + a[j] * x);
  }
  return best[3];
}

module.exports = { maxScore };
