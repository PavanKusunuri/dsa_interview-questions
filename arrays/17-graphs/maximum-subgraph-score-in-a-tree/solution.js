function maxSubgraphScore(n, edges, good) {
  const adjacent = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) {
    adjacent[a].push(b);
    adjacent[b].push(a);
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
  const down = good.map((g) => (g ? 1 : -1));
  for (let i = n - 1; i > 0; i--) down[parent[order[i]]] += Math.max(0, down[order[i]]);
  const result = [...down];
  for (const node of order.slice(1)) {
    result[node] = down[node] + Math.max(0, result[parent[node]] - Math.max(0, down[node]));
  }
  return result;
}

module.exports = { maxSubgraphScore };
