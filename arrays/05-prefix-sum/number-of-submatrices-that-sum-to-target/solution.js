function numSubmatrixSumTarget(matrix, target) {
  const rows = matrix.length;
  const cols = matrix[0].length;
  let total = 0;
  for (let top = 0; top < rows; top++) {
    const column = new Array(cols).fill(0);
    for (let bottom = top; bottom < rows; bottom++) {
      const seen = new Map([[0, 1]]);
      let prefix = 0;
      for (let c = 0; c < cols; c++) {
        column[c] += matrix[bottom][c];
        prefix += column[c];
        total += seen.get(prefix - target) ?? 0;
        seen.set(prefix, (seen.get(prefix) ?? 0) + 1);
      }
    }
  }
  return total;
}

module.exports = { numSubmatrixSumTarget };
