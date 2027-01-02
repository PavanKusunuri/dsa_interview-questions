function maxOutput(n, edges, price) {
  const graph = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) {
    graph[a].push(b);
    graph[b].push(a);
  }
  const parent = new Array(n).fill(-1);
  const order = [0];
  for (const node of order) {
    for (const other of graph[node]) {
      if (other === parent[node]) continue;
      parent[other] = node;
      order.push(other);
    }
  }
  const full = [...price]; // best downward sum with and without the end node
  const cut = new Array(n).fill(0);
  let best = 0;
  for (let i = n - 1; i > 0; i--) {
    const child = order[i];
    const node = parent[child];
    best = Math.max(best, full[node] + cut[child], cut[node] + full[child]);
    full[node] = Math.max(full[node], full[child] + price[node]);
    cut[node] = Math.max(cut[node], cut[child] + price[node]);
  }
  return best;
}

module.exports = { maxOutput };
