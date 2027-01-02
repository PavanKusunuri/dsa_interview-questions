function findLongestChain(pairs) {
  let count = 0;
  let end = -Infinity;
  for (const [a, b] of [...pairs].sort((x, y) => x[1] - y[1])) {
    if (a > end) {
      count++;
      end = b;
    }
  }
  return count;
}

module.exports = { findLongestChain };
