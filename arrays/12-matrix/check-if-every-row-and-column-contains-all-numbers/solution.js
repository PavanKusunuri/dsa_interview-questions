function checkValid(matrix) {
  const distinct = (line) => new Set(line).size === matrix.length;
  return matrix.every(distinct) && matrix[0].every((_, c) => distinct(matrix.map((row) => row[c])));
}

module.exports = { checkValid };
