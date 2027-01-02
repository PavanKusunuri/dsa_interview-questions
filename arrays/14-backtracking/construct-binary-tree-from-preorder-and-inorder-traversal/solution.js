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
function construct(preorder, inorder) {
  const index = new Map(inorder.map((v, i) => [v, i]));
  let at = 0;
  const build = (low, high) => {
    if (low > high) return null;
    const root = new TreeNode(preorder[at++]);
    const mid = index.get(root.val);
    root.left = build(low, mid - 1);
    root.right = build(mid + 1, high);
    return root;
  };
  return build(0, inorder.length - 1);
}

function buildTree(preorder, inorder) {
  return levelOrder(construct(preorder, inorder));
}

module.exports = { buildTree };
