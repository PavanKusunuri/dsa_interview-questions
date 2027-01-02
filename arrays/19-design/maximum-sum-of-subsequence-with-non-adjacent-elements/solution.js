function maximumSumSubsequence(nums, queries) {
  let size = 1;
  while (size < nums.length) size *= 2;
  const tree = new Array(2 * size).fill([0, 0, 0, 0]);
  const join = (a, b) => [
    Math.max(a[0] + b[2], a[1] + b[0]),
    Math.max(a[0] + b[3], a[1] + b[1]),
    Math.max(a[2] + b[2], a[3] + b[0]),
    Math.max(a[2] + b[3], a[3] + b[1]),
  ];
  nums.forEach((x, i) => (tree[size + i] = [0, 0, 0, Math.max(0, x)]));
  for (let i = size - 1; i > 0; i--) tree[i] = join(tree[2 * i], tree[2 * i + 1]);
  let total = 0;
  for (const [position, x] of queries) {
    let i = size + position;
    tree[i] = [0, 0, 0, Math.max(0, x)];
    for (i >>= 1; i > 0; i >>= 1) tree[i] = join(tree[2 * i], tree[2 * i + 1]);
    total = (total + tree[1][3]) % 1000000007;
  }
  return total;
}

module.exports = { maximumSumSubsequence };
