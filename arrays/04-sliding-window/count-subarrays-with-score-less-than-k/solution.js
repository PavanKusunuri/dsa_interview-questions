function countSubarrays(nums, k) {
  let total = 0;
  let left = 0;
  let window = 0;
  nums.forEach((x, right) => {
    window += x;
    while (window * (right - left + 1) >= k) window -= nums[left++];
    total += right - left + 1;
  });
  return total;
}

module.exports = { countSubarrays };
