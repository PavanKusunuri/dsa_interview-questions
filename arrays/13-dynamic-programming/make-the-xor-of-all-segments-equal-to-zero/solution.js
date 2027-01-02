function minChanges(nums, k) {
  let best = new Array(1024).fill(Infinity);
  best[0] = 0;
  for (let i = 0; i < k; i++) {
    const counts = new Map();
    let size = 0;
    for (let j = i; j < nums.length; j += k, size++) counts.set(nums[j], (counts.get(nums[j]) ?? 0) + 1);
    const floor = best.reduce((a, b) => Math.min(a, b)) + size;
    const current = new Array(1024).fill(floor);
    for (const [value, count] of counts) {
      for (let x = 0; x < 1024; x++) current[x] = Math.min(current[x], best[x ^ value] + size - count);
    }
    best = current;
  }
  return best[0];
}

module.exports = { minChanges };
