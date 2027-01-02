function mostProfitablePath(edges, bob, amount) {
  const n = amount.length;
  const graph = amount.map(() => []);
  for (const [a, b] of edges) {
    graph[a].push(b);
    graph[b].push(a);
  }
  const parent = new Array(n).fill(-1);
  const depth = new Array(n).fill(0);
  const order = [0];
  for (const node of order) {
    for (const other of graph[node]) {
      if (other === parent[node]) continue;
      parent[other] = node;
      depth[other] = depth[node] + 1;
      order.push(other);
    }
  }
  const bobTime = new Array(n).fill(Infinity);
  for (let node = bob, t = 0; node !== -1; node = parent[node], t++) bobTime[node] = t;
  const income = new Array(n).fill(0);
  let best = -Infinity;
  for (const node of order) {
    let gain = 0;
    if (depth[node] < bobTime[node]) gain = amount[node];
    else if (depth[node] === bobTime[node]) gain = amount[node] / 2;
    income[node] = (node ? income[parent[node]] : 0) + gain;
    if (node && graph[node].length === 1) best = Math.max(best, income[node]);
  }
  return best;
}

module.exports = { mostProfitablePath };
