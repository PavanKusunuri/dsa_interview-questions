function missingRolls(rolls, mean, n) {
  const need = mean * (rolls.length + n) - rolls.reduce((a, b) => a + b, 0);
  if (need < n || need > 6 * n) return [];
  const base = Math.floor(need / n);
  const extra = need % n;
  return Array.from({ length: n }, (_, i) => base + (i < extra ? 1 : 0));
}

module.exports = { missingRolls };
