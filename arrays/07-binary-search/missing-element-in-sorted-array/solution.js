function missingElement(nums, k) {
  let low = 0;
  let high = nums.length - 1;
  while (low < high) {
    const mid = (low + high + 1) >> 1;
    if (nums[mid] - nums[0] - mid < k) low = mid;
    else high = mid - 1;
  }
  return nums[0] + k + low;
}

module.exports = { missingElement };
