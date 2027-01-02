function findDiagonalOrder(nums) {
  const buckets = [];
  for (let r = nums.length - 1; r >= 0; r--) {
    for (let c = 0; c < nums[r].length; c++) (buckets[r + c] ??= []).push(nums[r][c]);
  }
  return buckets.flat();
}

module.exports = { findDiagonalOrder };
