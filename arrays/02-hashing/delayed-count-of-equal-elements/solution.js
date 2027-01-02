function delayedCount(nums, k) {
  const later = new Map();
  const result = new Array(nums.length).fill(0);
  for (let i = nums.length - 1; i >= 0; i--) {
    const j = i + k + 1;
    if (j < nums.length) later.set(nums[j], (later.get(nums[j]) ?? 0) + 1);
    result[i] = later.get(nums[i]) ?? 0;
  }
  return result;
}

module.exports = { delayedCount };
