function maximumPoints(edges, coins, k) {
  const n = coins.length;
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
  const keep = Array.from({ length: n }, () => new Array(15).fill(0));
  const halve = Array.from({ length: n }, () => new Array(15).fill(0));
  let best = [];
  for (let i = n - 1; i >= 0; i--) {
    const node = order[i];
    best = keep[node].map((sum, h) =>
      Math.max((coins[node] >> h) - k + sum, (coins[node] >> (h + 1)) + halve[node][h]),
    );
    const up = parent[node];
    if (up < 0) continue;
    for (let h = 0; h < 15; h++) {
      keep[up][h] += best[h];
      halve[up][h] += best[Math.min(h + 1, 14)];
    }
  }
  return best[0];
}

module.exports = { maximumPoints };
