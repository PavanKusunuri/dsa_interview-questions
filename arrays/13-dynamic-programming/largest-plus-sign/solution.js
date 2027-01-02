function orderOfLargestPlusSign(n, mines) {
  const zero = new Set(mines.map(([r, c]) => r * n + c));
  const arm = Array.from({ length: n }, () => new Array(n).fill(n));
  for (let i = 0; i < n; i++) {
    for (const forward of [true, false]) {
      let across = 0;
      let down = 0;
      for (let k = 0; k < n; k++) {
        const j = forward ? k : n - 1 - k;
        across = zero.has(i * n + j) ? 0 : across + 1;
        arm[i][j] = Math.min(arm[i][j], across);
        down = zero.has(j * n + i) ? 0 : down + 1;
        arm[j][i] = Math.min(arm[j][i], down);
      }
    }
  }
  return Math.max(...arm.map((row) => Math.max(...row)));
}

module.exports = { orderOfLargestPlusSign };
