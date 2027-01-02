function maximumSum(nums) {
  let best = 0;
  for (let k = 1; k <= nums.length; k++) {
    let total = 0;
    for (let j = 1; k * j * j <= nums.length; j++) total += nums[k * j * j - 1];
    best = Math.max(best, total);
  }
  return best;
}

module.exports = { maximumSum };
