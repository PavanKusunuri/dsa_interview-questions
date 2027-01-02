function maxTotalFruits(fruits, startPos, k) {
  let left = 0;
  let total = 0;
  let best = 0;
  fruits.forEach(([position, amount], right) => {
    total += amount;
    while (left <= right) {
      const first = fruits[left][0];
      if (position - first + Math.min(Math.abs(startPos - first), Math.abs(position - startPos)) <= k) break;
      total -= fruits[left++][1];
    }
    best = Math.max(best, total);
  });
  return best;
}

module.exports = { maxTotalFruits };
