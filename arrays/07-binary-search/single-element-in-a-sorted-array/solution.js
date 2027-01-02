function singleNonDuplicate(nums) {
  let low = 0;
  let high = nums.length - 1;
  while (low < high) {
    const mid = ((low + high) >> 1) & ~1;
    if (nums[mid] === nums[mid + 1]) low = mid + 2;
    else high = mid;
  }
  return nums[low];
}

module.exports = { singleNonDuplicate };
