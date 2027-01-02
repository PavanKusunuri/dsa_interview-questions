function minSubarraySort(nums, k) {
  const result = [];
  for (let left = 0; left + k <= nums.length; left++) {
    let high = -Infinity;
    let low = Infinity;
    let end = -1;
    let start = 0;
    for (let i = 0; i < k; i++) {
      const x = nums[left + i];
      if (x < high) end = i;
      high = Math.max(high, x);
    }
    for (let i = k - 1; i >= 0; i--) {
      const x = nums[left + i];
      if (x > low) start = i;
      low = Math.min(low, x);
    }
    result.push(end >= 0 ? end - start + 1 : 0);
  }
  return result;
}

module.exports = { minSubarraySort };
