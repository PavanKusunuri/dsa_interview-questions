function minMoves(rooks) {
  let total = 0;
  for (const axis of [0, 1]) {
    rooks.map((r) => r[axis]).sort((a, b) => a - b).forEach((x, i) => (total += Math.abs(x - i)));
  }
  return total;
}

module.exports = { minMoves };
