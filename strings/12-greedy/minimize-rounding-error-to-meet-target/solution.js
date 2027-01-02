function minimizeError(prices, target) {
  const amounts = prices.map((p) => Number(p.replace('.', '')));
  const fractions = amounts.map((a) => a % 1000).filter(Boolean).sort((a, b) => b - a);
  const ups = target - amounts.reduce((t, a) => t + Math.floor(a / 1000), 0);
  if (ups < 0 || ups > fractions.length) return '-1';
  const error = fractions.reduce((t, f, i) => t + (i < ups ? 1000 - f : f), 0);
  return `${Math.floor(error / 1000)}.${String(error % 1000).padStart(3, '0')}`;
}

module.exports = { minimizeError };
