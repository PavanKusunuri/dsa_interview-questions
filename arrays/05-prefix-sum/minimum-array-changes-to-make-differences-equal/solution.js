function minChanges(nums, k) {
  const half = nums.length / 2;
  const exact = new Array(k + 1).fill(0);
  const reach = new Array(k + 1).fill(0);
  for (let i = 0; i < half; i++) {
    const a = Math.min(nums[i], nums[nums.length - 1 - i]);
    const b = Math.max(nums[i], nums[nums.length - 1 - i]);
    exact[b - a]++;
    reach[Math.max(b, k - a)]++;
  }
  let best = Infinity;
  let short = 0;
  for (let x = 0; x <= k; x++) {
    best = Math.min(best, half + short - exact[x]);
    short += reach[x];
  }
  return best;
}

module.exports = { minChanges };
