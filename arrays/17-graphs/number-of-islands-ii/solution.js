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
function numIslands2(m, n, positions) {
  const dsu = new DSU(m * n);
  const land = new Set();
  let islands = 0;
  return positions.map(([r, c]) => {
    const cell = r * n + c;
    if (land.has(cell)) return islands;
    land.add(cell);
    islands++;
    for (const [a, b] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
      if (a < 0 || b < 0 || a >= m || b >= n) continue;
      if (land.has(a * n + b) && dsu.union(cell, a * n + b)) islands--;
    }
    return islands;
  });
}

module.exports = { numIslands2 };
