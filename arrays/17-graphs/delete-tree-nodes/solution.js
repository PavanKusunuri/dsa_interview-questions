function deleteTreeNodes(nodes, parent, value) {
  const children = Array.from({ length: nodes }, () => []);
  for (let i = 1; i < nodes; i++) children[parent[i]].push(i);
  const order = [0];
  for (const node of order) order.push(...children[node]);
  const total = [...value];
  const count = new Array(nodes).fill(1);
  for (let i = nodes - 1; i >= 0; i--) {
    const node = order[i];
    if (total[node] === 0) count[node] = 0;
    if (!node) continue;
    total[parent[node]] += total[node];
    count[parent[node]] += count[node];
  }
  return count[0];
}

module.exports = { deleteTreeNodes };
