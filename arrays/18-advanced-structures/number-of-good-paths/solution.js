function numberOfGoodPaths(vals, edges) {
  const parent = vals.map((_, i) => i);
  const count = vals.map(() => 1);
  const find = (x) => {
    while (parent[x] !== x) x = parent[x] = parent[parent[x]];
    return x;
  };
  let total = vals.length;
  const weight = ([a, b]) => Math.max(vals[a], vals[b]);
  for (const [a, b] of [...edges].sort((p, q) => weight(p) - weight(q))) {
    let x = find(a);
    let y = find(b);
    if (vals[x] < vals[y]) [x, y] = [y, x];
    if (vals[x] === vals[y]) {
      total += count[x] * count[y];
      count[x] += count[y];
    }
    parent[y] = x;
  }
  return total;
}

module.exports = { numberOfGoodPaths };
