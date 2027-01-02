function recoverOrder(order, friends) {
  const mine = new Set(friends);
  return order.filter((x) => mine.has(x));
}

module.exports = { recoverOrder };
