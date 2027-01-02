function sumOfPower(nums, k) {
  const ways = new Array(k + 1).fill(0);
  ways[0] = 1;
  for (const x of nums) {
    for (let s = k; s >= 0; s--) ways[s] = (2 * ways[s] + (s >= x ? ways[s - x] : 0)) % 1000000007;
  }
  return ways[k];
}

module.exports = { sumOfPower };
