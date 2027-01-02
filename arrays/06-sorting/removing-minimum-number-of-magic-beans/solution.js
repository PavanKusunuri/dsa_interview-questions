function minimumRemoval(beans) {
  const s = [...beans].sort((a, b) => a - b);
  const total = s.reduce((a, b) => a + b, 0);
  return total - s.reduce((best, x, i) => Math.max(best, x * (s.length - i)), 0);
}

module.exports = { minimumRemoval };
