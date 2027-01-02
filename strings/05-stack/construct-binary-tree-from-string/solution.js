class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

function str2tree(s) {
  const stack = [];
  let root = null;
  for (const token of s.match(/-?\d+|\)/g) ?? []) {
    if (token === ')') {
      stack.pop();
      continue;
    }
    const node = new TreeNode(Number(token));
    const parent = stack[stack.length - 1];
    if (!parent) root = node;
    else if (parent.left) parent.right = node;
    else parent.left = node;
    stack.push(node);
  }
  return root;
}

module.exports = { str2tree };
