function countArrays(original, bounds) {
  let low = -Infinity;
  let high = Infinity;
  original.forEach((x, i) => {
    low = Math.max(low, bounds[i][0] - x);
    high = Math.min(high, bounds[i][1] - x);
  });
  return Math.max(0, high - low + 1);
}

module.exports = { countArrays };
