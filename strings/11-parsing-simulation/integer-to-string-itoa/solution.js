function itoa(num, base) {
  const digits = '0123456789abcdefghijklmnopqrstuvwxyz';
  if (num === 0) return '0';
  let n = Math.abs(num);
  let out = '';
  while (n > 0) {
    out = digits[n % base] + out;
    n = Math.floor(n / base);
  }
  return (num < 0 ? '-' : '') + out;
}

module.exports = { itoa };
