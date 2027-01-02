function minMoves(nums, limit) {
  const diff = new Array(2 * limit + 2).fill(0);
  for (let i = 0; i < nums.length / 2; i++) {
    const a = Math.min(nums[i], nums[nums.length - 1 - i]);
    const b = Math.max(nums[i], nums[nums.length - 1 - i]);
    diff[2] += 2;
    diff[a + 1]--;
    diff[a + b]--;
    diff[a + b + 1]++;
    diff[b + limit + 1]++;
  }
  let running = 0;
  let best = Infinity;
  for (let sum = 2; sum <= 2 * limit; sum++) {
    running += diff[sum];
    best = Math.min(best, running);
  }
  return best;
}

module.exports = { minMoves };
