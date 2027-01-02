function numSubarrayProductLessThanK(nums, k) {
  let product = 1;
  let left = 0;
  let total = 0;
  for (let right = 0; right < nums.length; right++) {
    product *= nums[right];
    while (product >= k && left <= right) product /= nums[left++];
    total += right - left + 1;
  }
  return total;
}

module.exports = { numSubarrayProductLessThanK };
