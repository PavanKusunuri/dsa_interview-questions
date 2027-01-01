function printVertically(s) {
  const words = s.split(' ');
  const longest = Math.max(...words.map((w) => w.length));
  return Array.from({ length: longest }, (_, i) => words.map((w) => w[i] ?? ' ').join('').trimEnd());
}

module.exports = { printVertically };
