function partitionArray(nums, k) {
  const count = new Map();
  for (const x of nums) count.set(x, (count.get(x) ?? 0) + 1);
  return nums.length % k === 0 && Math.max(...new Set(count.values())) <= nums.length / k;
}

module.exports = { partitionArray };
