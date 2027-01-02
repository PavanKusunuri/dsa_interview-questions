function minRemovals(nums, target) {
  const most = new Map([[0, 0]]);
  for (const x of nums) {
    for (const [value, size] of [...most]) {
      if (size + 1 > (most.get(value ^ x) ?? -1)) most.set(value ^ x, size + 1);
    }
  }
  return most.has(target) ? nums.length - most.get(target) : -1;
}

module.exports = { minRemovals };
