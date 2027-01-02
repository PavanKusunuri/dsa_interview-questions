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
function areConnected(n, threshold, queries) {
  const dsu = new DSU(n + 1);
  for (let z = threshold + 1; z <= n; z++) {
    for (let multiple = 2 * z; multiple <= n; multiple += z) dsu.union(z, multiple);
  }
  return queries.map(([a, b]) => dsu.find(a) === dsu.find(b));
}

module.exports = { areConnected };
