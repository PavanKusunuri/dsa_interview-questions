class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

// LeetCode's level-order form, used by the tests
function levelOrder(root) {
  const result = [];
  const queue = [root];
  for (let i = 0; i < queue.length; i++) {
    const node = queue[i];
    result.push(node ? node.val : null);
    if (node) queue.push(node.left, node.right);
  }
  while (result.length && result[result.length - 1] === null) result.pop();
  return result;
}
function build(values) {
  const nodes = values.map((v) => (v === null ? null : new TreeNode(v)));
  let next = 1;
  for (const node of nodes) {
    if (!node) continue;
    node.left = nodes[next++] ?? null;
    node.right = nodes[next++] ?? null;
  }
  return nodes[0] ?? null;
}

function treeQueries(root, queries) {
  // LeetCode passes the root node; the tests here pass a level-order list
  if (Array.isArray(root)) root = build(root);
  const order = [[root, 0]];
  for (const [node, d] of order) {
    for (const child of [node.left, node.right]) if (child) order.push([child, d + 1]);
  }
  const height = new Map();
  const depth = new Map();
  const top = []; // two largest reaches per depth
  for (let i = order.length - 1; i >= 0; i--) {
    const [node, d] = order[i];
    let h = 0;
    for (const child of [node.left, node.right]) if (child) h = Math.max(h, height.get(child.val) + 1);
    height.set(node.val, h);
    depth.set(node.val, d);
    top[d] = [...(top[d] ?? []), d + h].sort((a, b) => b - a).slice(0, 2);
  }
  return queries.map((q) => {
    const d = depth.get(q);
    const best = top[d];
    if (best.length === 1) return d - 1;
    return d + height.get(q) === best[0] ? best[1] : best[0];
  });
}

module.exports = { treeQueries };
