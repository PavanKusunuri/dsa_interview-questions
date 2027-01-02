function twoCitySchedCost(costs) {
  const order = [...costs].sort((x, y) => x[0] - x[1] - (y[0] - y[1]));
  return order.reduce((total, [a, b], i) => total + (i < costs.length / 2 ? a : b), 0);
}

module.exports = { twoCitySchedCost };
