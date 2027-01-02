function splitArray(nums) {
  const n = nums.length;
  let up = 0;
  while (up + 1 < n && nums[up + 1] > nums[up]) up++;
  let down = n - 1;
  while (down && nums[down - 1] > nums[down]) down--;
  const total = nums.reduce((a, b) => a + b, 0);
  let best = -1;
  let left = 0;
  for (let i = 0; i < Math.min(up + 1, n - 1); i++) {
    left += nums[i];
    if (i + 1 < down) continue;
    const gap = Math.abs(2 * left - total);
    best = best < 0 ? gap : Math.min(best, gap);
  }
  return best;
}

module.exports = { splitArray };
