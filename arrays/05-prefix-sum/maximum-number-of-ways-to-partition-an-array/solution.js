function waysToPartition(nums, k) {
  const n = nums.length;
  const prefix = [...nums];
  for (let i = 1; i < n; i++) prefix[i] += prefix[i - 1];
  const total = prefix[n - 1];
  const right = new Map();
  const left = new Map();
  for (let i = 0; i < n - 1; i++) right.set(prefix[i], (right.get(prefix[i]) ?? 0) + 1);
  let best = right.get(total / 2) ?? 0;
  for (let i = 0; i < n; i++) {
    const d = k - nums[i];
    best = Math.max(best, (left.get((total + d) / 2) ?? 0) + (right.get((total - d) / 2) ?? 0));
    if (i < n - 1) {
      right.set(prefix[i], right.get(prefix[i]) - 1);
      left.set(prefix[i], (left.get(prefix[i]) ?? 0) + 1);
    }
  }
  return best;
}

module.exports = { waysToPartition };
