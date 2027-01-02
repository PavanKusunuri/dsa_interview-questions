class NumMatrix {
  constructor(matrix) {
    this.values = matrix.map((row) => row.map(() => 0));
    this.tree = Array.from({ length: matrix.length + 1 }, () => new Array(matrix[0].length + 1).fill(0));
    matrix.forEach((row, r) => row.forEach((v, c) => this.update(r, c, v)));
  }

  update(row, col, val) {
    const delta = val - this.values[row][col];
    this.values[row][col] = val;
    for (let r = row + 1; r < this.tree.length; r += r & -r) {
      for (let c = col + 1; c < this.tree[0].length; c += c & -c) this.tree[r][c] += delta;
    }
  }

  prefix(rows, cols) {
    let total = 0;
    for (let r = rows; r > 0; r &= r - 1) {
      for (let c = cols; c > 0; c &= c - 1) total += this.tree[r][c];
    }
    return total;
  }

  sumRegion(row1, col1, row2, col2) {
    return (
      this.prefix(row2 + 1, col2 + 1) - this.prefix(row1, col2 + 1) - this.prefix(row2 + 1, col1) + this.prefix(row1, col1)
    );
  }
}

module.exports = { NumMatrix };
