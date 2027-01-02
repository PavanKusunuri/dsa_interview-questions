function maxMatrixSum(matrix) {
  let total = 0;
  let negatives = 0;
  let smallest = Infinity;
  for (const row of matrix) {
    for (const v of row) {
      total += Math.abs(v);
      if (v < 0) negatives++;
      smallest = Math.min(smallest, Math.abs(v));
    }
  }
  return negatives % 2 ? total - 2 * smallest : total;
}

module.exports = { maxMatrixSum };
