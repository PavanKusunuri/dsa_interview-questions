function findSubtreeSizes(parent, s) {
  const n = parent.length;
  const children = Array.from({ length: n }, () => []);
  for (let i = 1; i < n; i++) children[parent[i]].push(i);
  const newParent = [...parent];
  const latest = new Map();
  const order = [];
  const stack = [[0, false]];
  while (stack.length) {
    const [node, leaving] = stack.pop();
    if (!latest.has(s[node])) latest.set(s[node], []);
    const path = latest.get(s[node]);
    if (leaving) {
      path.pop();
      continue;
    }
    if (path.length) newParent[node] = path[path.length - 1];
    path.push(node);
    order.push(node);
    stack.push([node, true]);
    for (const child of children[node]) stack.push([child, false]);
  }
  const size = new Array(n).fill(1);
  for (let i = order.length - 1; i > 0; i--) size[newParent[order[i]]] += size[order[i]];
  return size;
}

module.exports = { findSubtreeSizes };
