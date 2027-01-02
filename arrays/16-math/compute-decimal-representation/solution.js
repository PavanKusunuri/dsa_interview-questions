function decimalRepresentation(n) {
  const digits = [...String(n)];
  return digits.map((d, i) => Number(d) * 10 ** (digits.length - i - 1)).filter((x) => x);
}

module.exports = { decimalRepresentation };
