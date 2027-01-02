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
function construct(descriptions) {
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

function createBinaryTree(descriptions) {
  return levelOrder(construct(descriptions));
}

module.exports = { createBinaryTree };
