function minimumFlipsToReverse(n) {
  const bits = n.toString(2);
  return [...bits].filter((b, i) => b !== bits[bits.length - 1 - i]).length;
}

module.exports = { minimumFlipsToReverse };
