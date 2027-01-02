function maxPrice(items, capacity) {
  let total = 0;
  for (const [price, weight] of [...items].sort((a, b) => b[0] / b[1] - a[0] / a[1])) {
    const take = Math.min(weight, capacity);
    total += (price * take) / weight;
    capacity -= take;
    if (!capacity) return total;
  }
  return -1;
}

module.exports = { maxPrice };
