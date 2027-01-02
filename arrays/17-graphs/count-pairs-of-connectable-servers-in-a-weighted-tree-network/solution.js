function countPairsOfConnectableServers(edges, signalSpeed) {
  const n = edges.length + 1;
  const graph = Array.from({ length: n }, () => []);
  for (const [a, b, w] of edges) {
    graph[a].push([b, w]);
    graph[b].push([a, w]);
  }
  return graph.map((branches, root) => {
    let seen = 0;
    let pairs = 0;
    for (const [child, weight] of branches) {
      let found = 0;
      const stack = [[child, root, weight]];
      while (stack.length) {
        const [node, parent, distance] = stack.pop();
        if (distance % signalSpeed === 0) found++;
        for (const [v, w] of graph[node]) if (v !== parent) stack.push([v, node, distance + w]);
      }
      pairs += seen * found;
      seen += found;
    }
    return pairs;
  });
}

module.exports = { countPairsOfConnectableServers };
