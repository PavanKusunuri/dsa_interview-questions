function fractionAddition(expression) {
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  let top = 0;
  let bottom = 1;
  for (const [, a, b] of expression.matchAll(/([+-]?\d+)\/(\d+)/g)) {
    top = top * Number(b) + Number(a) * bottom;
    bottom *= Number(b);
    const common = gcd(top, bottom);
    top /= common;
    bottom /= common;
  }
  return `${top}/${bottom}`;
}

module.exports = { fractionAddition };
