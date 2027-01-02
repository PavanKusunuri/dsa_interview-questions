function maxSubarraySum(nums) {
  const largest = nums.reduce((a, b) => Math.max(a, b));
  if (largest <= 0) return largest;
  let size = 1;
  while (size < nums.length) size *= 2;
  const empty = [0, 0, 0, 0];
  const leaf = (x) => {
    const p = Math.max(x, 0);
    return [x, p, p, p];
  };
  const join = (a, b) => [
    a[0] + b[0],
    Math.max(a[1], a[0] + b[1]),
    Math.max(b[2], b[0] + a[2]),
    Math.max(a[3], b[3], a[2] + b[1]),
  ];
  const tree = new Array(2 * size).fill(empty);
  nums.forEach((x, i) => (tree[size + i] = leaf(x)));
  for (let i = size - 1; i > 0; i--) tree[i] = join(tree[2 * i], tree[2 * i + 1]);
  const assign = (i, node) => {
    i += size;
    tree[i] = node;
    for (i >>= 1; i > 0; i >>= 1) tree[i] = join(tree[2 * i], tree[2 * i + 1]);
  };
  const positions = new Map();
  nums.forEach((x, i) => {
    if (x >= 0) return;
    if (!positions.has(x)) positions.set(x, []);
    positions.get(x).push(i);
  });
  let best = tree[1][3];
  for (const [x, where] of positions) {
    for (const i of where) assign(i, empty);
    best = Math.max(best, tree[1][3]);
    for (const i of where) assign(i, leaf(x));
  }
  return best;
}

module.exports = { maxSubarraySum };
