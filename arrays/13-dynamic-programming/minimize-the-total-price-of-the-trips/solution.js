function minimumTotalPrice(n, edges, price, trips) {
  const graph = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) {
    graph[a].push(b);
    graph[b].push(a);
  }
  const used = new Array(n).fill(0);
  const walk = (node, parent, target) => {
    if (node === target || graph[node].some((v) => v !== parent && walk(v, node, target))) {
      used[node]++;
      return true;
    }
    return false;
  };
  for (const [start, end] of trips) walk(start, -1, end);
  const best = (node, parent) => {
    let full = used[node] * price[node];
    let half = full / 2;
    for (const v of graph[node]) {
      if (v === parent) continue;
      const [keep, cut] = best(v, node);
      full += Math.min(keep, cut);
      half += keep;
    }
    return [full, half];
  };
  return Math.min(...best(0, -1));
}

module.exports = { minimumTotalPrice };
