function minimumSumSubarray(nums, l, r) {
  const prefix = [0];
  for (const x of nums) prefix.push(prefix[prefix.length - 1] + x);
  let best = Infinity;
  for (let size = l; size <= r; size++) {
    for (let i = 0; i + size <= nums.length; i++) {
      const s = prefix[i + size] - prefix[i];
      if (s > 0) best = Math.min(best, s);
    }
  }
  return best === Infinity ? -1 : best;
}

module.exports = { minimumSumSubarray };
