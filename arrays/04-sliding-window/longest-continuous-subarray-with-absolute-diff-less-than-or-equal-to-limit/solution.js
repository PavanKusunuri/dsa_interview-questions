function longestSubarray(nums, limit) {
  const high = [];
  const low = [];
  let highHead = 0;
  let lowHead = 0;
  let left = 0;
  let best = 0;
  for (let right = 0; right < nums.length; right++) {
    const x = nums[right];
    while (high.length > highHead && high[high.length - 1] < x) high.pop();
    while (low.length > lowHead && low[low.length - 1] > x) low.pop();
    high.push(x);
    low.push(x);
    while (high[highHead] - low[lowHead] > limit) {
      if (nums[left] === high[highHead]) highHead++;
      if (nums[left] === low[lowHead]) lowHead++;
      left++;
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
}

module.exports = { longestSubarray };
