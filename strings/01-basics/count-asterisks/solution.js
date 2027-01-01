function countAsterisks(s) {
  return s
    .split('|')
    .filter((_, i) => i % 2 === 0)
    .reduce((total, piece) => total + piece.split('*').length - 1, 0);
}

module.exports = { countAsterisks };
