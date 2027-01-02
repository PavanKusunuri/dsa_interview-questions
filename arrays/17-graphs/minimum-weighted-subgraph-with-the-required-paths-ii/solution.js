function minimumWeight(edges, queries) {
  const n = edges.length + 1;
  const adjacent = Array.from({ length: n }, () => []);
  for (const [u, v, w] of edges) {
    adjacent[u].push([v, w]);
    adjacent[v].push([u, w]);
  }
  const parent = new Array(n).fill(0);
  const depth = new Array(n).fill(0);
  const reach = new Array(n).fill(0);
  const order = [0];
  for (const node of order) {
    for (const [child, w] of adjacent[node]) {
      if (child === parent[node]) continue;
      parent[child] = node;
      depth[child] = depth[node] + 1;
      reach[child] = reach[node] + w;
      order.push(child);
    }
  }
  const up = [parent];
  for (let size = n >> 1; size; size >>= 1) {
    const last = up[up.length - 1];
    up.push(last.map((p) => last[p]));
  }
  const distance = (a, b) => {
    let [x, y] = depth[a] >= depth[b] ? [a, b] : [b, a];
    for (let gap = depth[x] - depth[y], level = 0; gap; gap >>= 1, level++) if (gap & 1) x = up[level][x];
    if (x !== y) {
      for (let level = up.length - 1; level >= 0; level--) {
        if (up[level][x] !== up[level][y]) [x, y] = [up[level][x], up[level][y]];
      }
      x = parent[x];
    }
    return reach[a] + reach[b] - 2 * reach[x];
  };
  return queries.map(([a, b, c]) => (distance(a, b) + distance(b, c) + distance(a, c)) / 2);
}

module.exports = { minimumWeight };
