function stoneGameVI(aliceValues, bobValues) {
  const order = aliceValues.map((a, i) => [a, bobValues[i]]).sort((x, y) => y[0] + y[1] - x[0] - x[1]);
  return Math.sign(order.reduce((score, [a, b], i) => score + (i % 2 ? -b : a), 0));
}

module.exports = { stoneGameVI };
