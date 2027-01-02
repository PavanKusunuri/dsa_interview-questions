class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

// A tree from LeetCode's level-order list, used by the tests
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

function smallestFromLeaf(root) {
  // LeetCode passes the root node; the tests here pass its level-order values
  if (Array.isArray(root)) root = build(root);
  let best = null;
  const stack = [[root, '']];
  while (stack.length) {
    const [node, below] = stack.pop();
    const text = String.fromCharCode(97 + node.val) + below;
    if (!node.left && !node.right && (best === null || text < best)) best = text;
    for (const child of [node.left, node.right]) if (child) stack.push([child, text]);
  }
  return best;
}

module.exports = { smallestFromLeaf };
