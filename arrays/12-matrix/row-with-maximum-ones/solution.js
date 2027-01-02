function rowAndMaximumOnes(mat) {
  let best = [0, 0];
  mat.forEach((row, i) => {
    const ones = row.reduce((a, b) => a + b, 0);
    if (ones > best[1]) best = [i, ones];
  });
  return best;
}

module.exports = { rowAndMaximumOnes };
