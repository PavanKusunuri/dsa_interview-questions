function mostSimilar(n, roads, names, targetPath) {
  const graph = Array.from({ length: n }, () => []);
  for (const [a, b] of roads) {
    graph[a].push(b);
    graph[b].push(a);
  }
  let cost = names.map((name) => (name === targetPath[0] ? 0 : 1));
  const back = [];
  for (const name of targetPath.slice(1)) {
    const prev = graph.map((next) => next.reduce((best, v) => (cost[v] < cost[best] ? v : best)));
    back.push(prev);
    cost = prev.map((p, u) => cost[p] + (names[u] === name ? 0 : 1));
  }
  const path = [cost.indexOf(Math.min(...cost))];
  for (let i = back.length - 1; i >= 0; i--) path.push(back[i][path[path.length - 1]]);
  return path.reverse();
}

module.exports = { mostSimilar };
