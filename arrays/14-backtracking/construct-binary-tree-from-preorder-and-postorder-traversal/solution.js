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
function construct(preorder, postorder) {
  const root = new TreeNode(preorder[0]);
  const stack = [root];
  let done = 0;
  for (let i = 1; i < preorder.length; i++) {
    while (stack[stack.length - 1].val === postorder[done]) {
      stack.pop();
      done++;
    }
    const node = new TreeNode(preorder[i]);
    const parent = stack[stack.length - 1];
    if (parent.left) parent.right = node;
    else parent.left = node;
    stack.push(node);
  }
  return root;
}

function constructFromPrePost(preorder, postorder) {
  return levelOrder(construct(preorder, postorder));
}

module.exports = { constructFromPrePost };
