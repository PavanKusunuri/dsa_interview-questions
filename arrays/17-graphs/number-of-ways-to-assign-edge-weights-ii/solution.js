function assignEdgeWeights(edges, queries) {
  const n = edges.length + 1;
  const adjacent = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of edges) {
    adjacent[u].push(v);
    adjacent[v].push(u);
  }
  const parent = new Array(n + 1).fill(1);
  const depth = new Array(n + 1).fill(0);
  const order = [1];
  for (const node of order) {
    for (const child of adjacent[node]) {
      if (child === parent[node]) continue;
      parent[child] = node;
      depth[child] = depth[node] + 1;
      order.push(child);
    }
  }
  const up = [parent];
  for (let size = n >> 1; size; size >>= 1) {
    const last = up[up.length - 1];
    up.push(last.map((p) => last[p]));
  }
  const powers = [1];
  for (let i = 1; i < n; i++) powers.push((powers[i - 1] * 2) % 1000000007);
  return queries.map(([a, b]) => {
    let [x, y] = depth[a] >= depth[b] ? [a, b] : [b, a];
    for (let gap = depth[x] - depth[y], level = 0; gap; gap >>= 1, level++) if (gap & 1) x = up[level][x];
    if (x !== y) {
      for (let level = up.length - 1; level >= 0; level--) {
        if (up[level][x] !== up[level][y]) [x, y] = [up[level][x], up[level][y]];
      }
      x = parent[x];
    }
    const length = depth[a] + depth[b] - 2 * depth[x];
    return length ? powers[length - 1] : 0;
  });
}

module.exports = { assignEdgeWeights };
