function complexNumberMultiply(num1, num2) {
  const parse = (s) => s.slice(0, -1).split('+').map(Number);
  const [a, b] = parse(num1);
  const [c, d] = parse(num2);
  return `${a * c - b * d}+${a * d + b * c}i`;
}

module.exports = { complexNumberMultiply };
