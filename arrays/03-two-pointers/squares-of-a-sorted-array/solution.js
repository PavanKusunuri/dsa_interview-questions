function sortedSquares(nums) {
  const result = new Array(nums.length);
  let left = 0;
  let right = nums.length - 1;
  for (let i = nums.length - 1; i >= 0; i--) {
    const x = Math.abs(nums[left]) > Math.abs(nums[right]) ? nums[left++] : nums[right--];
    result[i] = x * x;
  }
  return result;
}

module.exports = { sortedSquares };
