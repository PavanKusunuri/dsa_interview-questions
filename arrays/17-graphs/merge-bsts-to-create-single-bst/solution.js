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

function canMerge(trees) {
  // LeetCode passes tree roots; the tests here pass level-order value lists
  const roots = trees.map((t) => (Array.isArray(t) ? build(t) : t));
  const leaves = new Set();
  for (const t of roots) for (const child of [t.left, t.right]) if (child) leaves.add(child.val);
  const tops = roots.filter((t) => !leaves.has(t.val));
  if (tops.length !== 1) return [];
  const byValue = new Map(roots.map((t) => [t.val, t]));
  byValue.delete(tops[0].val);
  const stack = [[tops[0], 0, Infinity]];
  while (stack.length) {
    const [node, low, high] = stack.pop();
    if (!(low < node.val && node.val < high)) return [];
    if (!node.left && !node.right && byValue.has(node.val)) {
      const other = byValue.get(node.val);
      byValue.delete(node.val);
      node.left = other.left;
      node.right = other.right;
    }
    if (node.left) stack.push([node.left, low, node.val]);
    if (node.right) stack.push([node.right, node.val, high]);
  }
  return byValue.size ? [] : levelOrder(tops[0]);
}

module.exports = { canMerge };
