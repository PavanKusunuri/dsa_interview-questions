function fractionToDecimal(numerator, denominator) {
  const sign = numerator !== 0 && numerator < 0 !== denominator < 0 ? '-' : '';
  const n = Math.abs(numerator);
  const d = Math.abs(denominator);
  let remainder = n % d;
  const head = sign + Math.floor(n / d);
  if (!remainder) return head;
  const digits = [];
  const seen = new Map();
  while (remainder && !seen.has(remainder)) {
    seen.set(remainder, digits.length);
    remainder *= 10;
    digits.push(Math.floor(remainder / d));
    remainder %= d;
  }
  if (remainder) {
    digits.splice(seen.get(remainder), 0, '(');
    digits.push(')');
  }
  return `${head}.${digits.join('')}`;
}

module.exports = { fractionToDecimal };
