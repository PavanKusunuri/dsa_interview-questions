class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}
function constructMaximumBinaryTree(nums) {
  const stack = [];
  for (const x of nums) {
    const node = new TreeNode(x);
    while (stack.length && stack[stack.length - 1].val < x) node.left = stack.pop();
    if (stack.length) stack[stack.length - 1].right = node;
    stack.push(node);
  }
  return stack[0];
}

module.exports = { constructMaximumBinaryTree };
