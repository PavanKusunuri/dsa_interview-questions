function alternatingSubarray(nums) {
  let best = -1;
  for (let i = 0; i < nums.length; i++) {
    let j = i + 1;
    while (j < nums.length && nums[j] - nums[i] === (j - i) % 2) j++;
    if (j - i > 1) best = Math.max(best, j - i);
  }
  return best;
}

module.exports = { alternatingSubarray };
