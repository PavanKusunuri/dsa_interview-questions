function countCompleteSubarrays(nums) {
  const need = new Set(nums).size;
  const window = new Map();
  let left = 0;
  let total = 0;
  for (const x of nums) {
    window.set(x, (window.get(x) ?? 0) + 1);
    while (window.size === need) {
      const old = nums[left++];
      window.set(old, window.get(old) - 1);
      if (!window.get(old)) window.delete(old);
    }
    total += left;
  }
  return total;
}

module.exports = { countCompleteSubarrays };
