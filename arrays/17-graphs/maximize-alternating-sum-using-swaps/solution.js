function maxAlternatingSum(nums, swaps) {
  const parent = nums.map((_, i) => i);
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  for (const [p, q] of swaps) parent[find(p)] = find(q);
  const groups = new Map();
  nums.forEach((x, i) => {
    const root = find(i);
    if (!groups.has(root)) groups.set(root, { values: [], plus: 0 });
    const group = groups.get(root);
    group.values.push(x);
    if (i % 2 === 0) group.plus++;
  });
  let total = 0;
  for (const { values, plus } of groups.values()) {
    values.sort((a, b) => b - a).forEach((v, i) => (total += i < plus ? v : -v));
  }
  return total;
}

module.exports = { maxAlternatingSum };
