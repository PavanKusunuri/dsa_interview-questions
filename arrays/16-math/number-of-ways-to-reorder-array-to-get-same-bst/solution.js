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
const MOD = 1000000007;
// (a * b) % MOD without losing precision
const mulmod = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
function numOfWays(nums) {
  const n = nums.length;
  const choose = [[1]];
  for (let i = 1; i < n; i++) {
    const last = choose[i - 1];
    const row = [1];
    for (let j = 1; j < i; j++) row.push((last[j - 1] + last[j]) % 1000000007);
    row.push(1);
    choose.push(row);
  }
  const dsu = new DSU(n + 2);
  const size = new Array(n + 2).fill(0);
  const ways = new Array(n + 2).fill(1);
  for (let i = n - 1; i >= 0; i--) {
    const v = nums[i];
    const parts = [v - 1, v + 1].map((u) => dsu.find(u)).filter((root) => size[root]);
    const left = parts.length ? size[parts[0]] : 0;
    const total = parts.reduce((sum, p) => sum + size[p], 0);
    let count = choose[total][left];
    for (const p of parts) count = mulmod(count, ways[p]);
    for (const p of parts) dsu.union(v, p);
    const root = dsu.find(v);
    size[root] = total + 1;
    ways[root] = count;
  }
  return (ways[dsu.find(nums[0])] - 1 + 1000000007) % 1000000007;
}

module.exports = { numOfWays };
