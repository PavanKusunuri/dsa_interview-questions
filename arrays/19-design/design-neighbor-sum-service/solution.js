class NeighborSum {
  constructor(grid) {
    this.grid = grid;
    this.where = new Map();
    grid.forEach((row, r) => row.forEach((v, c) => this.where.set(v, [r, c])));
  }

  sum(value, offsets) {
    const [r, c] = this.where.get(value);
    return offsets.reduce((total, [dr, dc]) => total + (this.grid[r + dr]?.[c + dc] ?? 0), 0);
  }

  adjacentSum(value) {
    return this.sum(value, [[1, 0], [-1, 0], [0, 1], [0, -1]]);
  }

  diagonalSum(value) {
    return this.sum(value, [[1, 1], [1, -1], [-1, 1], [-1, -1]]);
  }
}

module.exports = { NeighborSum };
