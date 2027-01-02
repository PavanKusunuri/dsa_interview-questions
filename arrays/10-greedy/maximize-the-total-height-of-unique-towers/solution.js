function maximumTotalSum(maximumHeight) {
  let total = 0;
  let current = Infinity;
  for (const h of [...maximumHeight].sort((a, b) => b - a)) {
    current = Math.min(h, current - 1);
    if (current <= 0) return -1;
    total += current;
  }
  return total;
}

module.exports = { maximumTotalSum };
