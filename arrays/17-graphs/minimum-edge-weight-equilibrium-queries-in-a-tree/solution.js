function minOperationsQueries(n, edges, queries) {
  const graph = Array.from({ length: n }, () => []);
  for (const [u, v, w] of edges) {
    graph[u].push([v, w - 1]);
    graph[v].push([u, w - 1]);
  }
  const depth = new Array(n).fill(0);
  const parent = new Array(n).fill(0);
  const count = Array.from({ length: n }, () => new Array(26).fill(0));
  const order = [0];
  for (const node of order) {
    for (const [other, w] of graph[node]) {
      if (node && other === parent[node]) continue;
      parent[other] = node;
      depth[other] = depth[node] + 1;
      count[other] = [...count[node]];
      count[other][w]++;
      order.push(other);
    }
  }
  const up = [parent];
  for (let i = 0; i < 14; i++) up.push(up[i].map((x) => up[i][x]));
  const ancestor = (a, b) => {
    if (depth[a] < depth[b]) [a, b] = [b, a];
    for (let bit = 0; bit < 15; bit++) if (((depth[a] - depth[b]) >> bit) & 1) a = up[bit][a];
    if (a === b) return a;
    for (let i = up.length - 1; i >= 0; i--) {
      if (up[i][a] !== up[i][b]) [a, b] = [up[i][a], up[i][b]];
    }
    return parent[a];
  };
  return queries.map(([a, b]) => {
    const c = ancestor(a, b);
    let most = 0;
    for (let w = 0; w < 26; w++) most = Math.max(most, count[a][w] + count[b][w] - 2 * count[c][w]);
    return depth[a] + depth[b] - 2 * depth[c] - most;
  });
}

module.exports = { minOperationsQueries };
