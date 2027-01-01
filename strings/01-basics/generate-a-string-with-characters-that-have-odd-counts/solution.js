function generateTheString(n) {
  return n % 2 ? 'a'.repeat(n) : 'a'.repeat(n - 1) + 'b';
}

module.exports = { generateTheString };
