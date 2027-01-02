function componentValue(nums, edges) {
  const n = nums.length;
  const graph = nums.map(() => []);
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
  const total = nums.reduce((a, b) => a + b, 0);
  for (let pieces = Math.min(n, Math.floor(total / Math.max(...nums))); pieces > 1; pieces--) {
    if (total % pieces) continue;
    const value = total / pieces;
    const carried = [...nums];
    let valid = true;
    for (let i = n - 1; i > 0 && valid; i--) {
      const node = order[i];
      if (carried[node] > value) valid = false;
      else if (carried[node] < value) carried[parent[node]] += carried[node];
    }
    if (valid && carried[0] === value) return pieces - 1;
  }
  return 0;
}

module.exports = { componentValue };
