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
function distanceLimitedPathsExist(n, edgeList, queries) {
  const edges = [...edgeList].sort((a, b) => a[2] - b[2]);
  const dsu = new DSU(n);
  const result = new Array(queries.length).fill(false);
  let i = 0;
  const order = queries.map((_, q) => q).sort((a, b) => queries[a][2] - queries[b][2]);
  for (const q of order) {
    const [a, b, limit] = queries[q];
    while (i < edges.length && edges[i][2] < limit) {
      dsu.union(edges[i][0], edges[i][1]);
      i++;
    }
    result[q] = dsu.find(a) === dsu.find(b);
  }
  return result;
}

module.exports = { distanceLimitedPathsExist };
