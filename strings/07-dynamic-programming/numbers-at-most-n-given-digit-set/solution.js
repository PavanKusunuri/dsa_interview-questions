function atMostNGivenDigitSet(digits, n) {
  const s = String(n);
  const d = digits.length;
  let total = 0;
  for (let length = 1; length < s.length; length++) total += d ** length;
  for (let i = 0; i < s.length; i++) {
    total += digits.filter((x) => x < s[i]).length * d ** (s.length - i - 1);
    if (!digits.includes(s[i])) return total;
  }
  return total + 1;
}

module.exports = { atMostNGivenDigitSet };
