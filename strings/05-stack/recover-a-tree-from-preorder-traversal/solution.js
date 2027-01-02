class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

function recoverFromPreorder(traversal) {
  const stack = [];
  for (const [, dashes, value] of traversal.matchAll(/(-*)(\d+)/g)) {
    stack.length = dashes.length;
    const node = new TreeNode(Number(value));
    const parent = stack[stack.length - 1];
    if (parent) {
      if (parent.left) parent.right = node;
      else parent.left = node;
    }
    stack.push(node);
  }
  return stack[0];
}

module.exports = { recoverFromPreorder };
