function findMin(nums) {
  let low = 0;
  let high = nums.length - 1;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (nums[mid] > nums[high]) low = mid + 1;
    else if (nums[mid] < nums[high]) high = mid;
    else high--;
  }
  return nums[low];
}

module.exports = { findMin };
