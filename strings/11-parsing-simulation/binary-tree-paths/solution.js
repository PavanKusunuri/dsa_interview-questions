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

function binaryTreePaths(root) {
  // LeetCode passes the root node; the tests here pass its level-order values
  if (Array.isArray(root)) root = build(root);
  const result = [];
  const stack = root ? [[root, '']] : [];
  while (stack.length) {
    const [node, above] = stack.pop();
    const path = above + node.val;
    if (!node.left && !node.right) result.push(path);
    for (const child of [node.right, node.left]) if (child) stack.push([child, `${path}->`]);
  }
  return result;
}

module.exports = { binaryTreePaths };
