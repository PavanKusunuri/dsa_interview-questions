function minActivationCost(edges, values) {
  const n = values.length;
  const odd = values.map((v) => [...v.toString(2)].filter((bit) => bit === '1').length % 2);
  const graph = Array.from({ length: n }, () => []);
  let best = Infinity;
  for (const [u, v, cost] of edges) {
    graph[u].push([v, cost]);
    graph[v].push([u, cost]);
    if (!odd[u] && !odd[v]) best = Math.min(best, cost);
  }
  const parent = new Array(n).fill(-1);
  const above = new Array(n).fill(0);
  const order = [0];
  for (const node of order) {
    for (const [child, cost] of graph[node]) {
      if (child === parent[node]) continue;
      parent[child] = node;
      above[child] = cost;
      order.push(child);
    }
  }
  const nearest = odd.map((flag) => (flag ? 0 : Infinity));
  for (let i = n - 1; i > 0; i--) {
    const node = order[i];
    const up = parent[node];
    const through = nearest[node] + above[node];
    best = Math.min(best, nearest[up] + through);
    nearest[up] = Math.min(nearest[up], through);
  }
  return best < Infinity ? best : -1;
}

module.exports = { minActivationCost };
