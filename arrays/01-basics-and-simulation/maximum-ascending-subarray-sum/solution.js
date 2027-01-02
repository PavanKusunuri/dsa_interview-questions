function maxAscendingSum(nums) {
  let best = 0;
  let total = 0;
  nums.forEach((x, i) => {
    total = i && x > nums[i - 1] ? total + x : x;
    best = Math.max(best, total);
  });
  return best;
}

module.exports = { maxAscendingSum };
