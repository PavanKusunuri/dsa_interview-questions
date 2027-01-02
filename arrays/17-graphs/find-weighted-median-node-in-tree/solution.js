function findMedian(n, edges, queries) {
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
  const ancestor = (a, b) => {
    if (depth[a] < depth[b]) [a, b] = [b, a];
    for (let gap = depth[a] - depth[b], level = 0; gap; gap >>= 1, level++) if (gap & 1) a = up[level][a];
    if (a === b) return a;
    for (let level = up.length - 1; level >= 0; level--) {
      if (up[level][a] !== up[level][b]) [a, b] = [up[level][a], up[level][b]];
    }
    return parent[a];
  };
  return queries.map(([u, v]) => {
    const top = ancestor(u, v);
    const total = reach[u] + reach[v] - 2 * reach[top];
    let x;
    if (2 * (reach[u] - reach[top]) >= total) {
      x = u;
      for (let level = up.length - 1; level >= 0; level--) {
        if (2 * (reach[u] - reach[up[level][x]]) < total) x = up[level][x];
      }
      if (2 * (reach[u] - reach[x]) < total) x = parent[x];
    } else {
      x = v;
      for (let level = up.length - 1; level >= 0; level--) {
        if (2 * (reach[u] - 2 * reach[top] + reach[up[level][x]]) >= total) x = up[level][x];
      }
    }
    return x;
  });
}

module.exports = { findMedian };
