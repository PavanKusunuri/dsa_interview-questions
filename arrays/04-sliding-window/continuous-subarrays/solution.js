function continuousSubarrays(nums) {
  const window = new Map();
  let left = 0;
  let total = 0;
  nums.forEach((x, right) => {
    window.set(x, (window.get(x) ?? 0) + 1);
    while (Math.max(...window.keys()) - Math.min(...window.keys()) > 2) {
      const old = nums[left++];
      window.set(old, window.get(old) - 1);
      if (!window.get(old)) window.delete(old);
    }
    total += right - left + 1;
  });
  return total;
}

module.exports = { continuousSubarrays };
