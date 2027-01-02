class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}
function construct(nums, low, high) {
  if (low > high) return null;
  const mid = (low + high + 1) >> 1;
  return new TreeNode(nums[mid], construct(nums, low, mid - 1), construct(nums, mid + 1, high));
}

function sortedArrayToBST(nums) {
  return construct(nums, 0, nums.length - 1);
}

module.exports = { sortedArrayToBST };
