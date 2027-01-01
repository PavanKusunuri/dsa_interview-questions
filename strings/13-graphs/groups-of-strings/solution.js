function groupStrings(words) {
  const parent = new Map();
  const size = new Map();
  for (const word of words) {
    let mask = 0;
    for (const c of word) mask |= 1 << (c.charCodeAt(0) - 97);
    parent.set(mask, mask);
    size.set(mask, (size.get(mask) ?? 0) + 1);
  }
  const find = (x) => {
    while (parent.get(x) !== x) {
      parent.set(x, parent.get(parent.get(x)));
      x = parent.get(x);
    }
    return x;
  };
  const union = (a, b) => {
    a = find(a);
    b = find(b);
    if (a === b) return;
    parent.set(b, a);
    size.set(a, size.get(a) + size.get(b));
  };
  const removed = new Map();
  for (const mask of [...parent.keys()]) {
    for (let bits = mask; bits; bits &= bits - 1) {
      const smaller = mask ^ (bits & -bits);
      if (parent.has(smaller)) union(mask, smaller);
      if (!removed.has(smaller)) removed.set(smaller, mask);
      union(mask, removed.get(smaller));
    }
  }
  const roots = new Set([...parent.keys()].map(find));
  return [roots.size, Math.max(...[...roots].map((r) => size.get(r)))];
}

module.exports = { groupStrings };
