function findMaxPathScore(edges, online, k) {
  const n = online.length;
  const graph = Array.from({ length: n }, () => []);
  const incoming = new Array(n).fill(0);
  for (const [u, v, w] of edges) {
    if (online[u] && online[v]) {
      graph[u].push([v, w]);
      incoming[v]++;
    }
  }
  const order = [...incoming.keys()].filter((i) => !incoming[i]);
  for (const node of order) {
    for (const [v] of graph[node]) if (!--incoming[v]) order.push(v);
  }
  const reachable = (least) => {
    const distance = new Array(n).fill(Infinity);
    distance[0] = 0;
    for (const node of order) {
      const d = distance[node];
      if (d > k) continue;
      for (const [v, w] of graph[node]) if (w >= least && d + w < distance[v]) distance[v] = d + w;
    }
    return distance[n - 1] <= k;
  };
  const costs = [...new Set(edges.map((e) => e[2]))].sort((a, b) => a - b);
  let low = 0;
  let high = costs.length - 1;
  let best = -1;
  while (low <= high) {
    const mid = (low + high) >> 1;
    if (reachable(costs[mid])) {
      best = costs[mid];
      low = mid + 1;
    } else high = mid - 1;
  }
  return best;
}

module.exports = { findMaxPathScore };
