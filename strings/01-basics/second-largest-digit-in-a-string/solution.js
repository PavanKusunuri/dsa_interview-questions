function secondHighest(s) {
  const digits = [...new Set(s.replace(/\D/g, ''))].map(Number).sort((a, b) => a - b);
  return digits.length > 1 ? digits[digits.length - 2] : -1;
}

module.exports = { secondHighest };
