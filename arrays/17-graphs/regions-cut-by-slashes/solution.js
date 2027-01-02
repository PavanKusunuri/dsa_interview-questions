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
function regionsBySlashes(grid) {
  const n = grid.length;
  const dsu = new DSU(4 * n * n);
  grid.forEach((row, r) => {
    [...row].forEach((ch, c) => {
      const base = 4 * (r * n + c); // 0 top, 1 right, 2 bottom, 3 left
      if (ch !== '\\') {
        dsu.union(base, base + 3);
        dsu.union(base + 1, base + 2);
      }
      if (ch !== '/') {
        dsu.union(base, base + 1);
        dsu.union(base + 2, base + 3);
      }
      if (r) dsu.union(base, base - 4 * n + 2);
      if (c) dsu.union(base + 3, base - 4 + 1);
    });
  });
  return dsu.count;
}

module.exports = { regionsBySlashes };
