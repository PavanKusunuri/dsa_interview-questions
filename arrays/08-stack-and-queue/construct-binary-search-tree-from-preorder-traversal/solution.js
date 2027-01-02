class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}
function bstFromPreorder(preorder) {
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

module.exports = { bstFromPreorder };
