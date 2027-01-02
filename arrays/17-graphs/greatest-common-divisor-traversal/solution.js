function canTraverseAllPairs(nums) {
  if (nums.length === 1) return true;
  if (nums.includes(1)) return false;
  const parent = new Map();
  const find = (x) => {
    if (!parent.has(x)) parent.set(x, x);
    while (parent.get(x) !== x) {
      parent.set(x, parent.get(parent.get(x)));
      x = parent.get(x);
    }
    return x;
  };
  const join = (a, b) => parent.set(find(a), find(b));
  for (const x of new Set(nums)) {
    let rest = x;
    for (let p = 2; p * p <= rest; p++) {
      if (rest % p) continue;
      join(p, x);
      while (rest % p === 0) rest /= p;
    }
    if (rest > 1) join(rest, x);
  }
  return new Set(nums.map(find)).size === 1;
}

module.exports = { canTraverseAllPairs };
