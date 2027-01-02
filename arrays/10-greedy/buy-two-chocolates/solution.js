function buyChoco(prices, money) {
  const [a, b] = [...prices].sort((x, y) => x - y);
  return a + b <= money ? money - a - b : money;
}

module.exports = { buyChoco };
