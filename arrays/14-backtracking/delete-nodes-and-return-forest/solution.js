class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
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

function delNodes(root, toDelete) {
  // LeetCode passes a tree; the tests here pass its level-order values
  if (Array.isArray(root)) root = build(root);
  const doomed = new Set(toDelete);
  const forest = [];
  const prune = (node, isRoot) => {
    if (!node) return null;
    const gone = doomed.has(node.val);
    if (isRoot && !gone) forest.push(node);
    node.left = prune(node.left, gone);
    node.right = prune(node.right, gone);
    return gone ? null : node;
  };
  prune(root, true);
  return forest;
}

module.exports = { delNodes };
