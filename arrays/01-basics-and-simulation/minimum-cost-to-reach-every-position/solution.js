function minCosts(cost) {
  let low = Infinity;
  return cost.map((c) => (low = Math.min(low, c)));
}

module.exports = { minCosts };
