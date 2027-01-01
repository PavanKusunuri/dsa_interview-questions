function minimumCost(s) {
  const n = s.length;
  let total = 0;
  for (let i = 1; i < n; i++) if (s[i] !== s[i - 1]) total += Math.min(i, n - i);
  return total;
}

module.exports = { minimumCost };
