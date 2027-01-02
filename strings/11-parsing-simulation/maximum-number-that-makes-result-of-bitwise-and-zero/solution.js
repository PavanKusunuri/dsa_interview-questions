function maxNumber(n) {
  return 2 ** (n.toString(2).length - 1) - 1;
}

module.exports = { maxNumber };
