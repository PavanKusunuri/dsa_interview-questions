function countSubarrays(nums, k) {
  const low = [];
  const high = [];
  let lowHead = 0;
  let highHead = 0;
  let total = 0;
  let left = 0;
  nums.forEach((x, right) => {
    while (low.length > lowHead && nums[low[low.length - 1]] >= x) low.pop();
    low.push(right);
    while (high.length > highHead && nums[high[high.length - 1]] <= x) high.pop();
    high.push(right);
    while ((nums[high[highHead]] - nums[low[lowHead]]) * (right - left + 1) > k) {
      left++;
      if (low[lowHead] < left) lowHead++;
      if (high[highHead] < left) highHead++;
    }
    total += right - left + 1;
  });
  return total;
}

module.exports = { countSubarrays };
