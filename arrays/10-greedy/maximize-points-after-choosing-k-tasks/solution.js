function maxPoints(technique1, technique2, k) {
  const gains = technique1.map((a, i) => a - technique2[i]).sort((a, b) => b - a);
  const base = technique2.reduce((a, b) => a + b, 0);
  return gains.reduce((total, g, i) => (i < k || g > 0 ? total + g : total), base);
}

module.exports = { maxPoints };
