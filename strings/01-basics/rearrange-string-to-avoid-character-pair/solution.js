function rearrangeString(s, x, y) {
  const group = (c) => (c === y ? 0 : c === x ? 2 : 1);
  return [...s].sort((a, b) => group(a) - group(b)).join('');
}

module.exports = { rearrangeString };
