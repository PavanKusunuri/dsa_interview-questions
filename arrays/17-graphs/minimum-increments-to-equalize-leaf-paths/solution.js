function minIncrease(n, edges, cost) {
  const adjacent = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adjacent[u].push(v);
    adjacent[v].push(u);
  }
  const parent = new Array(n).fill(-1);
  const order = [0];
  for (const node of order) {
    for (const child of adjacent[node]) {
      if (child === parent[node]) continue;
      parent[child] = node;
      order.push(child);
    }
  }
  const below = Array.from({ length: n }, () => []);
  let changed = 0;
  for (let i = n - 1; i >= 0; i--) {
    const node = order[i];
    const best = below[node].reduce((a, b) => Math.max(a, b), 0);
    changed += below[node].filter((v) => v < best).length;
    if (node) below[parent[node]].push(best + cost[node]);
  }
  return changed;
}

module.exports = { minIncrease };
