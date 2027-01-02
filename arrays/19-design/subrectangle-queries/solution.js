class SubrectangleQueries {
  constructor(rectangle) {
    this.grid = rectangle;
    this.updates = [];
  }

  updateSubrectangle(row1, col1, row2, col2, newValue) {
    this.updates.push([row1, col1, row2, col2, newValue]);
  }

  getValue(row, col) {
    for (let i = this.updates.length - 1; i >= 0; i--) {
      const [r1, c1, r2, c2, value] = this.updates[i];
      if (row >= r1 && row <= r2 && col >= c1 && col <= c2) return value;
    }
    return this.grid[row][col];
  }
}

module.exports = { SubrectangleQueries };
