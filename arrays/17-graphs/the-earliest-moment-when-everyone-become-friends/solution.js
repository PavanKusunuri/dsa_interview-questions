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
function earliestAcq(logs, n) {
  const dsu = new DSU(n);
  for (const [time, a, b] of [...logs].sort((x, y) => x[0] - y[0])) {
    dsu.union(a, b);
    if (dsu.count === 1) return time;
  }
  return -1;
}

module.exports = { earliestAcq };
