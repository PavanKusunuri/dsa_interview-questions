function countSquares(matrix) {
  const row = new Array(matrix[0].length + 1).fill(0);
  let total = 0;
  for (const line of matrix) {
    let diagonal = 0;
    for (let c = 1; c <= line.length; c++) {
      const above = row[c];
      row[c] = line[c - 1] ? 1 + Math.min(above, row[c - 1], diagonal) : 0;
      diagonal = above;
      total += row[c];
    }
  }
  return total;
}

module.exports = { countSquares };
