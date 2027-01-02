function mostPoints(questions) {
  const n = questions.length;
  const best = new Array(n + 1).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    const [points, skip] = questions[i];
    best[i] = Math.max(best[i + 1], points + best[Math.min(n, i + skip + 1)]);
  }
  return best[0];
}

module.exports = { mostPoints };
