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
function minimumHammingDistance(source, target, allowedSwaps) {
  const dsu = new DSU(source.length);
  for (const [a, b] of allowedSwaps) dsu.union(a, b);
  const have = new Map();
  source.forEach((x, i) => {
    const key = `${dsu.find(i)},${x}`;
    have.set(key, (have.get(key) ?? 0) + 1);
  });
  let mismatches = 0;
  target.forEach((x, i) => {
    const key = `${dsu.find(i)},${x}`;
    if (have.get(key) > 0) have.set(key, have.get(key) - 1);
    else mismatches++;
  });
  return mismatches;
}

module.exports = { minimumHammingDistance };
