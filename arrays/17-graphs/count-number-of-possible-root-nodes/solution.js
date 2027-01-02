function rootCount(edges, guesses, k) {
  const n = edges.length + 1;
  const graph = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) {
    graph[a].push(b);
    graph[b].push(a);
  }
  const guessed = new Set(guesses.map(([u, v]) => u * n + v));
  const has = (u, v) => (guessed.has(u * n + v) ? 1 : 0);
  const parent = new Array(n).fill(-1);
  const order = [0];
  for (const node of order) {
    for (const other of graph[node]) {
      if (other === parent[node]) continue;
      parent[other] = node;
      order.push(other);
    }
  }
  const score = new Array(n).fill(0);
  for (const v of order.slice(1)) score[0] += has(parent[v], v);
  for (const v of order.slice(1)) score[v] = score[parent[v]] - has(parent[v], v) + has(v, parent[v]);
  return score.filter((s) => s >= k).length;
}

module.exports = { rootCount };
