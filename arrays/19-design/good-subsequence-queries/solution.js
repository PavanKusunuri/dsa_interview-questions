const gcd = (a, b) => (b ? gcd(b, a % b) : a);
function countGoodSubseq(nums, p, queries) {
  const n = nums.length;
  const a = [...nums];
  let size = 1;
  while (size < n) size *= 2;
  const tree = new Array(2 * size).fill(0);
  let count = 0;
  a.forEach((x, i) => {
    if (x % p === 0) {
      tree[size + i] = x;
      count++;
    }
  });
  for (let i = size - 1; i > 0; i--) tree[i] = gcd(tree[2 * i], tree[2 * i + 1]);
  const without = (i) => {
    let g = 0;
    for (let node = size + i; node > 1; node >>= 1) g = gcd(g, tree[node ^ 1]);
    return g;
  };
  let result = 0;
  for (const [i, value] of queries) {
    count += (value % p === 0 ? 1 : 0) - (a[i] % p === 0 ? 1 : 0);
    a[i] = value;
    let node = size + i;
    tree[node] = value % p === 0 ? value : 0;
    for (node >>= 1; node > 0; node >>= 1) tree[node] = gcd(tree[2 * node], tree[2 * node + 1]);
    if (tree[1] !== p) continue;
    if (count < n || n > 7 || a.some((_, j) => without(j) === p)) result++;
  }
  return result;
}

module.exports = { countGoodSubseq };
