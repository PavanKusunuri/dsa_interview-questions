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

function tree2str(root) {
  // LeetCode passes the root node; the tests here pass its level-order values
  if (Array.isArray(root)) root = build(root);
  const write = (node) => {
    let text = String(node.val);
    if (node.left || node.right) text += `(${node.left ? write(node.left) : ''})`;
    if (node.right) text += `(${write(node.right)})`;
    return text;
  };
  return root ? write(root) : '';
}

module.exports = { tree2str };
