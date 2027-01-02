function numOfUnplacedFruits(fruits, baskets) {
  let size = 1;
  while (size < baskets.length) size *= 2;
  const tree = new Array(2 * size).fill(0);
  baskets.forEach((b, i) => (tree[size + i] = b));
  for (let i = size - 1; i > 0; i--) tree[i] = Math.max(tree[2 * i], tree[2 * i + 1]);
  let unplaced = 0;
  for (const fruit of fruits) {
    if (tree[1] < fruit) {
      unplaced++;
      continue;
    }
    let i = 1;
    while (i < size) {
      i *= 2;
      if (tree[i] < fruit) i++;
    }
    tree[i] = 0;
    for (i >>= 1; i > 0; i >>= 1) tree[i] = Math.max(tree[2 * i], tree[2 * i + 1]);
  }
  return unplaced;
}

module.exports = { numOfUnplacedFruits };
