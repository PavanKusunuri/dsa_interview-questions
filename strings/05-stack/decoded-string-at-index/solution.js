function decodeAtIndex(s, k) {
  let size = 0n;
  let target = BigInt(k);
  const isDigit = (c) => c >= '0' && c <= '9';
  for (const c of s) size = isDigit(c) ? size * BigInt(c) : size + 1n;
  for (let i = s.length - 1; i >= 0; i--) {
    const c = s[i];
    target %= size;
    if (target === 0n && !isDigit(c)) return c;
    size = isDigit(c) ? size / BigInt(c) : size - 1n;
  }
  return '';
}

module.exports = { decodeAtIndex };
