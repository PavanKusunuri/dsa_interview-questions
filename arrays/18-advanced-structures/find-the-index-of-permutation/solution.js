const MOD = 1000000007;
// (a * b) % MOD without losing precision
const mulmod = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
class Fenwick {
  constructor(n) {
    this.tree = new Array(n + 1).fill(0);
  }

  add(i, delta) {
    for (i++; i < this.tree.length; i += i & -i) this.tree[i] += delta;
  }

  // sum of the first i values
  sum(i) {
    let total = 0;
    for (; i > 0; i -= i & -i) total += this.tree[i];
    return total;
  }
}
function getPermutationIndex(perm) {
  const n = perm.length;
  const unused = new Fenwick(n);
  for (let i = 0; i < n; i++) unused.add(i, 1);
  const factorial = [1];
  for (let i = 1; i < n; i++) factorial.push(mulmod(factorial[i - 1], i));
  let index = 0;
  perm.forEach((x, i) => {
    index = (index + mulmod(unused.sum(x - 1), factorial[n - 1 - i])) % MOD;
    unused.add(x - 1, -1);
  });
  return index;
}

module.exports = { getPermutationIndex };
