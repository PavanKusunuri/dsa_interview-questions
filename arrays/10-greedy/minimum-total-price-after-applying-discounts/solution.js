function minPrice(prices, discounts) {
  const cuts = [...discounts].sort((a, b) => b - a);
  const items = [...prices].sort((a, b) => b - a);
  return items.reduce((total, p, i) => total + p * (100 - (cuts[i] ?? 0)), 0) / 100;
}

module.exports = { minPrice };
