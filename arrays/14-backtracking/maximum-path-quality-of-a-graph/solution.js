function maximalPathQuality(values, edges, maxTime) {
  const graph = values.map(() => []);
  for (const [a, b, t] of edges) {
    graph[a].push([b, t]);
    graph[b].push([a, t]);
  }
  const visits = values.map(() => 0);
  visits[0] = 1;
  let best = 0;
  const walk = (node, time, quality) => {
    if (node === 0) best = Math.max(best, quality);
    for (const [other, t] of graph[node]) {
      if (time + t > maxTime) continue;
      const gain = visits[other] ? 0 : values[other];
      visits[other]++;
      walk(other, time + t, quality + gain);
      visits[other]--;
    }
  };
  walk(0, 0, values[0]);
  return best;
}

module.exports = { maximalPathQuality };
