class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}
function createBinaryTree(descriptions) {
  const nodes = new Map();
  const children = new Set();
  const node = (value) => {
    if (!nodes.has(value)) nodes.set(value, new TreeNode(value));
    return nodes.get(value);
  };
  for (const [parent, child, isLeft] of descriptions) {
    node(parent)[isLeft ? 'left' : 'right'] = node(child);
    children.add(child);
  }
  return nodes.get([...nodes.keys()].find((value) => !children.has(value)));
}

module.exports = { createBinaryTree };
