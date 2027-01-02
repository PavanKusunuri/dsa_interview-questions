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
function construct(preorder) {
  const root = new TreeNode(preorder[0]);
  const stack = [root];
  for (const value of preorder.slice(1)) {
    const node = new TreeNode(value);
    let parent = null;
    while (stack.length && stack[stack.length - 1].val < value) parent = stack.pop();
    if (parent) parent.right = node;
    else stack[stack.length - 1].left = node;
    stack.push(node);
  }
  return root;
}

function bstFromPreorder(preorder) {
  return levelOrder(construct(preorder));
}

module.exports = { bstFromPreorder };
