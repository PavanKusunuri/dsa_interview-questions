function minimumCost(cost) {
  return [...cost].sort((a, b) => b - a).reduce((total, c, i) => total + (i % 3 === 2 ? 0 : c), 0);
}

module.exports = { minimumCost };
