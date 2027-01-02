function sortByBits(arr) {
  const bits = (x) => x.toString(2).split('1').length - 1;
  return [...arr].sort((a, b) => bits(a) - bits(b) || a - b);
}

module.exports = { sortByBits };
