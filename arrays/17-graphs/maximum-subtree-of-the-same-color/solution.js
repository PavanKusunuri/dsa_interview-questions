function maximumSubtreeSize(edges, colors) {
  const n = colors.length;
  const graph = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) {
    graph[a].push(b);
    graph[b].push(a);
  }
  const parent = new Array(n).fill(-1);
  const order = [0];
  for (const node of order) {
    for (const child of graph[node]) {
      if (child === parent[node]) continue;
      parent[child] = node;
      order.push(child);
    }
  }
  const size = new Array(n).fill(1);
  const uniform = new Array(n).fill(true);
  let best = 1;
  for (let i = n - 1; i >= 0; i--) {
    const node = order[i];
    if (uniform[node]) best = Math.max(best, size[node]);
    const up = parent[node];
    if (up < 0) continue;
    size[up] += size[node];
    if (!uniform[node] || colors[up] !== colors[node]) uniform[up] = false;
  }
  return best;
}

module.exports = { maximumSubtreeSize };
