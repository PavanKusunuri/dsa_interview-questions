function waysToSplitArray(nums) {
  const total = nums.reduce((a, b) => a + b, 0);
  let left = 0;
  let ways = 0;
  for (const x of nums.slice(0, -1)) {
    left += x;
    if (left >= total - left) ways++;
  }
  return ways;
}

module.exports = { waysToSplitArray };
