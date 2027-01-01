function minimumOperationsSpecial(num) {
  const n = num.length;
  let best = n - (num.includes('0') ? 1 : 0);
  for (const [first, second] of ['00', '25', '50', '75']) {
    const j = num.lastIndexOf(second);
    const i = j > 0 ? num.lastIndexOf(first, j - 1) : -1;
    if (i >= 0) best = Math.min(best, n - i - 2);
  }
  return best;
}

module.exports = { minimumOperationsSpecial };
