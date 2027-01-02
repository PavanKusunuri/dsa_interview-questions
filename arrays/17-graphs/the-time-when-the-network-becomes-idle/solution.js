function networkBecomesIdle(edges, patience) {
  const graph = patience.map(() => []);
  for (const [a, b] of edges) {
    graph[a].push(b);
    graph[b].push(a);
  }
  const distance = patience.map(() => -1);
  distance[0] = 0;
  const order = [0];
  for (const node of order) {
    for (const other of graph[node]) {
      if (distance[other] < 0) {
        distance[other] = distance[node] + 1;
        order.push(other);
      }
    }
  }
  let latest = 0;
  for (let i = 1; i < patience.length; i++) {
    const trip = 2 * distance[i];
    latest = Math.max(latest, Math.floor((trip - 1) / patience[i]) * patience[i] + trip);
  }
  return latest + 1;
}

module.exports = { networkBecomesIdle };
