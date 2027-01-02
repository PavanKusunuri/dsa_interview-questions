function maxBalancedShipments(weight) {
  let count = 0;
  let top = 0;
  for (const w of weight) {
    if (w < top) {
      count++;
      top = 0;
    } else top = w;
  }
  return count;
}

module.exports = { maxBalancedShipments };
