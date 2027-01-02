function repeatedStringMatch(a, b, x, y) {
  const copies = Math.min(y, Math.floor((a.length + b.length) / b.length) + 2);
  const part = b.repeat(copies);
  const offset = a.repeat(Math.floor(part.length / a.length) + 2).indexOf(part);
  return offset >= 0 && offset + y * b.length <= x * a.length;
}

module.exports = { repeatedStringMatch };
