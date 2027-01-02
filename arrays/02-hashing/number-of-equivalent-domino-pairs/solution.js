function numEquivDominoPairs(dominoes) {
  const seen = new Array(100).fill(0);
  let total = 0;
  for (const [a, b] of dominoes) total += seen[Math.min(a, b) * 10 + Math.max(a, b)]++;
  return total;
}

module.exports = { numEquivDominoPairs };
