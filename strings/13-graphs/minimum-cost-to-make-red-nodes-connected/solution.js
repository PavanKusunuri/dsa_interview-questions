function minCost(n, colors, edges) {
  const graph = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    graph[u].push(v);
    graph[v].push(u);
  }
  const parent = new Array(n).fill(-1);
  const order = [0];
  for (let head = 0; head < order.length; head++) {
    const u = order[head];
    for (const v of graph[u]) {
      if (v === parent[u]) continue;
      parent[v] = u;
      order.push(v);
    }
  }
  const size = new Array(n).fill(1);
  const gain = new Array(n).fill(0);
  let red = 0;
  let heaviest = 0;
  for (let i = n - 1; i >= 0; i--) {
    const u = order[i];
    const weight = colors[u] === 'R' ? size[u] : -size[u];
    red += Math.max(weight, 0);
    gain[u] += weight;
    heaviest = Math.max(heaviest, gain[u]);
    const p = parent[u];
    if (p >= 0) {
      size[p] += size[u];
      gain[p] += Math.max(0, gain[u]);
    }
  }
  return red - heaviest;
}

module.exports = { minCost };
