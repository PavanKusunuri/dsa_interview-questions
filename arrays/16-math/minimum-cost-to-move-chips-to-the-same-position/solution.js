function minCostToMoveChips(position) {
  const odd = position.filter((p) => p % 2).length;
  return Math.min(odd, position.length - odd);
}

module.exports = { minCostToMoveChips };
