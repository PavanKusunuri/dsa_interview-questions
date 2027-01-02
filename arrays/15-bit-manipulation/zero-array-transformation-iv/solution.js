function minZeroArray(nums, queries) {
  const reach = nums.map(() => 1n);
  const waiting = new Set(nums.map((_, i) => i).filter((i) => nums[i]));
  if (!waiting.size) return 0;
  for (let used = 0; used < queries.length; used++) {
    const [left, right, value] = queries[used];
    for (let i = left; i <= right; i++) {
      if (!waiting.has(i)) continue;
      reach[i] = BigInt.asUintN(nums[i] + 1, reach[i] | (reach[i] << BigInt(value)));
      if ((reach[i] >> BigInt(nums[i])) & 1n) waiting.delete(i);
    }
    if (!waiting.size) return used + 1;
  }
  return -1;
}

module.exports = { minZeroArray };
