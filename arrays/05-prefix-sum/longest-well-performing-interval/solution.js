function longestWPI(hours) {
  const first = new Map();
  let score = 0;
  let best = 0;
  hours.forEach((h, i) => {
    score += h > 8 ? 1 : -1;
    if (!first.has(score)) first.set(score, i);
    if (score > 0) best = i + 1;
    else if (first.has(score - 1)) best = Math.max(best, i - first.get(score - 1));
  });
  return best;
}

module.exports = { longestWPI };
