function countSubarrays(nums, k) {
  const top = nums.reduce((a, b) => Math.max(a, b));
  let left = 0;
  let count = 0;
  let total = 0;
  for (const x of nums) {
    if (x === top) count++;
    while (count >= k) if (nums[left++] === top) count--;
    total += left;
  }
  return total;
}

module.exports = { countSubarrays };
