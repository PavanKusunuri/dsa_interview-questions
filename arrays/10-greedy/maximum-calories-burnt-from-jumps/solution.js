function maxCaloriesBurnt(heights) {
  const order = [...heights].sort((a, b) => a - b);
  let low = 0;
  let high = order.length - 1;
  let previous = 0;
  let total = 0;
  for (let turn = 0; turn < order.length; turn++) {
    const current = turn % 2 ? order[low++] : order[high--];
    total += (current - previous) ** 2;
    previous = current;
  }
  return total;
}

module.exports = { maxCaloriesBurnt };
