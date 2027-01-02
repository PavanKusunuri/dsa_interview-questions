function maxActivated(points) {
  const parent = new Map();
  const find = (x) => {
    if (!parent.has(x)) parent.set(x, x);
    while (parent.get(x) !== x) {
      parent.set(x, parent.get(parent.get(x)));
      x = parent.get(x);
    }
    return x;
  };
  for (const [x, y] of points) parent.set(find(`r${x}`), find(`c${y}`));
  const sizes = new Map();
  for (const [x] of points) {
    const root = find(`r${x}`);
    sizes.set(root, (sizes.get(root) ?? 0) + 1);
  }
  const [a, b = 0] = [...sizes.values()].sort((p, q) => q - p);
  return a + b + 1;
}

module.exports = { maxActivated };
