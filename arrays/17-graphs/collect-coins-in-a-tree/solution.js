function collectTheCoins(coins, edges) {
  const n = coins.length;
  const graph = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) {
    graph[a].push(b);
    graph[b].push(a);
  }
  const degree = graph.map((g) => g.length);
  const removed = new Array(n).fill(false);
  const remove = (u) => {
    removed[u] = true;
    for (const v of graph[u]) degree[v]--;
  };
  const stack = [];
  for (let u = 0; u < n; u++) if (degree[u] === 1 && !coins[u]) stack.push(u);
  while (stack.length) {
    const u = stack.pop();
    remove(u);
    for (const v of graph[u]) if (!removed[v] && degree[v] === 1 && !coins[v]) stack.push(v);
  }
  for (let round = 0; round < 2; round++) {
    const leaves = [];
    for (let u = 0; u < n; u++) if (!removed[u] && degree[u] <= 1) leaves.push(u);
    leaves.forEach(remove);
  }
  return 2 * edges.filter(([a, b]) => !removed[a] && !removed[b]).length;
}

module.exports = { collectTheCoins };
