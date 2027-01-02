function leftmostColumnWithOne(binaryMatrix) {
  // LeetCode passes a BinaryMatrix object; the tests pass a list of rows
  const plain = Array.isArray(binaryMatrix);
  const [rows, cols] = plain ? [binaryMatrix.length, binaryMatrix[0].length] : binaryMatrix.dimensions();
  const get = plain ? (r, c) => binaryMatrix[r][c] : (r, c) => binaryMatrix.get(r, c);
  let row = 0;
  let col = cols - 1;
  while (row < rows && col >= 0) {
    if (get(row, col)) col--;
    else row++;
  }
  return col < cols - 1 ? col + 1 : -1;
}

module.exports = { leftmostColumnWithOne };
