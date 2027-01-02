function kthSmallestSubarraySum(nums, k) {
  const count = (limit) => {
    let total = 0;
    let left = 0;
    let window = 0;
    nums.forEach((x, right) => {
      window += x;
      while (window > limit) window -= nums[left++];
      total += right - left + 1;
    });
    return total;
  };
  let low = nums.reduce((a, b) => Math.min(a, b));
  let high = nums.reduce((a, b) => a + b, 0);
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (count(mid) >= k) high = mid;
    else low = mid + 1;
  }
  return low;
}

module.exports = { kthSmallestSubarraySum };
