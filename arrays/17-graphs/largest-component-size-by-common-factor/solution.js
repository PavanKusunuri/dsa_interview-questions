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
function largestComponentSize(nums) {
  const dsu = new DSU(Math.max(...nums) + 1);
  for (const x of nums) {
    let rest = x;
    for (let p = 2; p * p <= rest; p++) {
      if (rest % p) continue;
      dsu.union(x, p);
      while (rest % p === 0) rest /= p;
    }
    if (rest > 1) dsu.union(x, rest);
  }
  const size = new Map();
  let best = 0;
  for (const x of nums) {
    const root = dsu.find(x);
    size.set(root, (size.get(root) ?? 0) + 1);
    best = Math.max(best, size.get(root));
  }
  return best;
}

module.exports = { largestComponentSize };
