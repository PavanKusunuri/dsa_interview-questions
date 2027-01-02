function numberOfGoodSubarraySplits(nums) {
  let previous = -1;
  let ways = 1;
  nums.forEach((x, i) => {
    if (!x) return;
    if (previous >= 0) ways = (ways * (i - previous)) % 1000000007;
    previous = i;
  });
  return previous < 0 ? 0 : ways;
}

module.exports = { numberOfGoodSubarraySplits };
