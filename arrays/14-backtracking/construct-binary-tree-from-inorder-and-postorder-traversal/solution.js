class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}
function buildTree(inorder, postorder) {
  const index = new Map(inorder.map((v, i) => [v, i]));
  let at = postorder.length - 1;
  const build = (low, high) => {
    if (low > high) return null;
    const root = new TreeNode(postorder[at--]);
    const mid = index.get(root.val);
    root.right = build(mid + 1, high);
    root.left = build(low, mid - 1);
    return root;
  };
  return build(0, inorder.length - 1);
}

module.exports = { buildTree };
