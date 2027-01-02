function luckyNumbers(matrix) {
  const columnMax = new Set(matrix[0].map((_, c) => Math.max(...matrix.map((row) => row[c]))));
  return matrix.map((row) => Math.min(...row)).filter((v) => columnMax.has(v));
}

module.exports = { luckyNumbers };
