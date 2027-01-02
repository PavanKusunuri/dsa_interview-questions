function weightedSum(parent, nums) {
  const children = parent.map(() => []);
  for (let i = 1; i < parent.length; i++) children[parent[i]].push(i);
  const depth = parent.map(() => 1);
  const order = [0];
  for (const node of order) {
    for (const child of children[node]) {
      depth[child] = depth[node] + 1;
      order.push(child);
    }
  }
  const height = depth[order[order.length - 1]];
  return nums.reduce((total, x, i) => total + x * (height - depth[i] + 1), 0);
}

module.exports = { weightedSum };
