function minimumCost(n, edges, query) {
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  for (const [u, v] of edges) parent[find(u)] = find(v);
  const value = new Array(n).fill(-1);
  for (const [u, , w] of edges) value[find(u)] &= w;
  return query.map(([s, t]) => (find(s) === find(t) ? value[find(s)] : -1));
}

module.exports = { minimumCost };
