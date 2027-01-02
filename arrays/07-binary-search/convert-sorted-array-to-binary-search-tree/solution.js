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
function construct(nums, low, high) {
  if (low > high) return null;
  const mid = (low + high + 1) >> 1;
  return new TreeNode(nums[mid], construct(nums, low, mid - 1), construct(nums, mid + 1, high));
}

function sortedArrayToBST(nums) {
  return levelOrder(construct(nums, 0, nums.length - 1));
}

module.exports = { sortedArrayToBST };
