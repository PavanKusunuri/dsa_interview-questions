function incremovableSubarrayCount(nums) {
  const n = nums.length;
  let end = 0;
  while (end + 1 < n && nums[end] < nums[end + 1]) end++;
  if (end === n - 1) return (n * (n + 1)) / 2;
  let total = end + 2;
  for (let j = n - 1; ; j--) {
    let low = 0;
    let high = end + 1;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (nums[mid] < nums[j]) low = mid + 1;
      else high = mid;
    }
    total += low + 1;
    if (nums[j - 1] >= nums[j]) return total;
  }
}

module.exports = { incremovableSubarrayCount };
