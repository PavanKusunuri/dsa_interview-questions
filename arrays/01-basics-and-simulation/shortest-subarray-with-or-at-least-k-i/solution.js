function minimumSubarrayLength(nums, k) {
  let best = Infinity;
  for (let i = 0; i < nums.length; i++) {
    let value = 0;
    for (let j = i; j < nums.length; j++) {
      value |= nums[j];
      if (value >= k) {
        best = Math.min(best, j - i + 1);
        break;
      }
    }
  }
  return best === Infinity ? -1 : best;
}

module.exports = { minimumSubarrayLength };
