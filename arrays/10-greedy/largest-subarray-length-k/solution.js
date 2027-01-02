function largestSubarray(nums, k) {
  let start = 0;
  for (let i = 1; i <= nums.length - k; i++) if (nums[i] > nums[start]) start = i;
  return nums.slice(start, start + k);
}

module.exports = { largestSubarray };
