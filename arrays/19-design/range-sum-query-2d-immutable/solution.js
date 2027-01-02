class NumMatrix {
  constructor(matrix) {
    this.p = Array.from({ length: matrix.length + 1 }, () => new Array(matrix[0].length + 1).fill(0));
    matrix.forEach((row, r) => {
      row.forEach((x, c) => {
        this.p[r + 1][c + 1] = x + this.p[r][c + 1] + this.p[r + 1][c] - this.p[r][c];
      });
    });
  }

  sumRegion(row1, col1, row2, col2) {
    const p = this.p;
    return p[row2 + 1][col2 + 1] - p[row1][col2 + 1] - p[row2 + 1][col1] + p[row1][col1];
  }
}

module.exports = { NumMatrix };
