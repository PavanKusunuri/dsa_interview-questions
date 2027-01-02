function countSpecialSubsequences(nums) {
  const ways = [0, 0, 0];
  for (const x of nums) ways[x] = (2 * ways[x] + (x ? ways[x - 1] : 1)) % 1000000007;
  return ways[2];
}

module.exports = { countSpecialSubsequences };
