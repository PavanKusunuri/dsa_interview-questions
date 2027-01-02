function numberOfGoodPartitions(nums) {
  const last = new Map(nums.map((x, i) => [x, i]));
  let reach = 0;
  let ways = 1;
  for (let i = 0; i + 1 < nums.length; i++) {
    reach = Math.max(reach, last.get(nums[i]));
    if (reach === i) ways = (ways * 2) % 1000000007;
  }
  return ways;
}

module.exports = { numberOfGoodPartitions };
