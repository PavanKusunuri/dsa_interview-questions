function maximumGood(statements) {
  const n = statements.length;
  let best = 0;
  for (let mask = 0; mask < 1 << n; mask++) {
    const good = statements.map((_, i) => (mask >> i) & 1);
    const size = good.reduce((a, b) => a + b, 0);
    if (size <= best) continue;
    if (statements.every((row, i) => !good[i] || row.every((v, j) => v === 2 || v === good[j]))) best = size;
  }
  return best;
}

module.exports = { maximumGood };
