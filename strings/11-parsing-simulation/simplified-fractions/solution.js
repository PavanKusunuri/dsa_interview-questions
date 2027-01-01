function simplifiedFractions(n) {
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const result = [];
  for (let b = 2; b <= n; b++) {
    for (let a = 1; a < b; a++) if (gcd(a, b) === 1) result.push(`${a}/${b}`);
  }
  return result;
}

module.exports = { simplifiedFractions };
