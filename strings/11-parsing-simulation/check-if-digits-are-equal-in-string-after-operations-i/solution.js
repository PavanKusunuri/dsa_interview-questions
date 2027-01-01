function hasSameDigitsSmall(s) {
  let digits = [...s].map(Number);
  while (digits.length > 2) digits = digits.slice(1).map((d, i) => (d + digits[i]) % 10);
  return digits[0] === digits[1];
}

module.exports = { hasSameDigitsSmall };
