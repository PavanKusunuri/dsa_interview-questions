function resultArray(nums, k, queries) {
  let size = 1;
  while (size < nums.length) size *= 2;
  const empty = [1 % k, new Array(k).fill(0)];
  const leaf = (x) => {
    const counts = new Array(k).fill(0);
    counts[x % k] = 1;
    return [x % k, counts];
  };
  const join = (a, b) => {
    const counts = [...a[1]];
    b[1].forEach((count, r) => (counts[(a[0] * r) % k] += count));
    return [(a[0] * b[0]) % k, counts];
  };
  const tree = new Array(2 * size).fill(empty);
  nums.forEach((x, i) => (tree[size + i] = leaf(x)));
  for (let i = size - 1; i > 0; i--) tree[i] = join(tree[2 * i], tree[2 * i + 1]);
  return queries.map(([index, value, start, x]) => {
    let i = size + index;
    tree[i] = leaf(value);
    for (i >>= 1; i > 0; i >>= 1) tree[i] = join(tree[2 * i], tree[2 * i + 1]);
    const left = [];
    const right = [];
    for (let low = size + start, high = 2 * size; low < high; low >>= 1, high >>= 1) {
      if (low & 1) left.push(tree[low++]);
      if (high & 1) right.push(tree[--high]);
    }
    return [...left, ...right.reverse()].reduce(join, empty)[1][x];
  });
}

module.exports = { resultArray };
