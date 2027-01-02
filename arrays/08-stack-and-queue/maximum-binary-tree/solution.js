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
function construct(nums) {
  const stack = [];
  for (const x of nums) {
    const node = new TreeNode(x);
    while (stack.length && stack[stack.length - 1].val < x) node.left = stack.pop();
    if (stack.length) stack[stack.length - 1].right = node;
    stack.push(node);
  }
  return stack[0];
}

function constructMaximumBinaryTree(nums) {
  return levelOrder(construct(nums));
}

module.exports = { constructMaximumBinaryTree };
