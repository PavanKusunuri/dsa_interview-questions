function maxCoins(lane1, lane2) {
  let [zero, one, two, best] = [-Infinity, -Infinity, -Infinity, -Infinity];
  lane1.forEach((a, i) => {
    const b = lane2[i];
    [zero, one, two] = [a + Math.max(zero, 0), b + Math.max(one, zero, 0), a + Math.max(two, one, 0)];
    best = Math.max(best, zero, one, two);
  });
  return best;
}

module.exports = { maxCoins };
