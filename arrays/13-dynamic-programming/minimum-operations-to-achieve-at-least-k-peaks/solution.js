function minOperations(nums, k) {
  const n = nums.length;
  if (k > Math.floor(n / 2)) return -1;
  if (!k) return 0;
  const cost = nums.map((x, i) => Math.max(0, Math.max(nums[(i + n - 1) % n], nums[(i + 1) % n]) + 1 - x));
  const line = (values, need) => {
    let two = new Array(need + 1).fill(Infinity);
    two[0] = 0;
    let one = [...two];
    for (const c of values) {
      const next = one.map((best, j) => (j ? Math.min(best, two[j - 1] + c) : 0));
      two = one;
      one = next;
    }
    return one[need];
  };
  return Math.min(line(cost.slice(1), k), cost[0] + line(cost.slice(2, -1), k - 1));
}

module.exports = { minOperations };
