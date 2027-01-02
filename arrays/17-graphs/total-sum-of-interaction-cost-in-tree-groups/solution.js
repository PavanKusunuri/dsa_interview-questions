function interactionCosts(n, edges, group) {
  const adjacent = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adjacent[u].push(v);
    adjacent[v].push(u);
  }
  const parent = new Array(n).fill(-1);
  const order = [0];
  for (const node of order) {
    for (const child of adjacent[node]) {
      if (child === parent[node]) continue;
      parent[child] = node;
      order.push(child);
    }
  }
  const members = new Map();
  for (const g of group) members.set(g, (members.get(g) ?? 0) + 1);
  let total = 0;
  for (const [label, count] of members) {
    const size = group.map((g) => (g === label ? 1 : 0));
    for (let i = n - 1; i > 0; i--) {
      const node = order[i];
      size[parent[node]] += size[node];
      total += size[node] * (count - size[node]);
    }
  }
  return total;
}

module.exports = { interactionCosts };
