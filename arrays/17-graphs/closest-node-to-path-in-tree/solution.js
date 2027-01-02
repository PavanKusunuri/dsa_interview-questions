function closestNode(n, edges, query) {
  const graph = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) {
    graph[a].push(b);
    graph[b].push(a);
  }
  const depth = new Array(n).fill(0);
  const parent = new Array(n).fill(0);
  const order = [0];
  for (const node of order) {
    for (const child of graph[node]) {
      if (child === parent[node]) continue;
      parent[child] = node;
      depth[child] = depth[node] + 1;
      order.push(child);
    }
  }
  const up = [parent];
  for (let k = 1; 1 << k <= n; k++) up.push(up[k - 1].map((p) => up[k - 1][p]));
  const lca = (a, b) => {
    if (depth[a] < depth[b]) [a, b] = [b, a];
    up.forEach((table, k) => {
      if (((depth[a] - depth[b]) >> k) & 1) a = table[a];
    });
    for (let k = up.length - 1; k >= 0; k--) {
      if (up[k][a] !== up[k][b]) [a, b] = [up[k][a], up[k][b]];
    }
    return a === b ? a : parent[a];
  };
  return query.map(([s, e, x]) => [lca(s, e), lca(s, x), lca(e, x)].reduce((p, q) => (depth[q] > depth[p] ? q : p)));
}

module.exports = { closestNode };
