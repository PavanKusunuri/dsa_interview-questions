function countPartitions(nums, k) {
  const MOD = 1000000007;
  const low = [];
  const high = [];
  let lowHead = 0;
  let highHead = 0;
  let ways = 1;
  const prefix = [0, 1];
  let left = 0;
  nums.forEach((x, i) => {
    while (low.length > lowHead && nums[low[low.length - 1]] >= x) low.pop();
    low.push(i);
    while (high.length > highHead && nums[high[high.length - 1]] <= x) high.pop();
    high.push(i);
    while (nums[high[highHead]] - nums[low[lowHead]] > k) {
      left++;
      if (low[lowHead] < left) lowHead++;
      if (high[highHead] < left) highHead++;
    }
    ways = (prefix[i + 1] - prefix[left] + MOD) % MOD;
    prefix.push((prefix[i + 1] + ways) % MOD);
  });
  return ways;
}

module.exports = { countPartitions };
