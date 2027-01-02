function maxCount(m, n, ops) {
  for (const [a, b] of ops) [m, n] = [Math.min(m, a), Math.min(n, b)];
  return m * n;
}

module.exports = { maxCount };
