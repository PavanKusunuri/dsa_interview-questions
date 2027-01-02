class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}
function buildTree(preorder, inorder) {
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

module.exports = { buildTree };
