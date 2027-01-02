function maxSumTrionic(nums) {
  let up = -Infinity;
  let down = -Infinity;
  let again = -Infinity;
  let best = -Infinity;
  for (let i = 1; i < nums.length; i++) {
    const a = nums[i - 1];
    const b = nums[i];
    if (b > a) [up, down, again] = [Math.max(up, a) + b, -Infinity, Math.max(again, down) + b];
    else if (b < a) [up, down, again] = [-Infinity, Math.max(down, up) + b, -Infinity];
    else up = down = again = -Infinity;
    best = Math.max(best, again);
  }
  return best;
}

module.exports = { maxSumTrionic };
