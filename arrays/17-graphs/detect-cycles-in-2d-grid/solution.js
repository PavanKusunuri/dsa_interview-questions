class DSU {
  constructor(n) {
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.size = new Array(n).fill(1);
    this.count = n;
  }

  find(x) {
    while (this.parent[x] !== x) {
      this.parent[x] = this.parent[this.parent[x]];
      x = this.parent[x];
    }
    return x;
  }

  union(a, b) {
    a = this.find(a);
    b = this.find(b);
    if (a === b) return false;
    if (this.size[a] < this.size[b]) [a, b] = [b, a];
    this.parent[b] = a;
    this.size[a] += this.size[b];
    this.count--;
    return true;
  }
}
function containsCycle(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const dsu = new DSU(rows * cols);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cell = r * cols + c;
      if (r && grid[r - 1][c] === grid[r][c] && !dsu.union(cell, cell - cols)) return true;
      if (c && grid[r][c - 1] === grid[r][c] && !dsu.union(cell, cell - 1)) return true;
    }
  }
  return false;
}

module.exports = { containsCycle };
