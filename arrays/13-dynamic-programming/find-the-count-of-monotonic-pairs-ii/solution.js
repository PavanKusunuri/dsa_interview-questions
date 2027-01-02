function countOfPairs(nums) {
  const MOD = 1000000007;
  let ways = new Array(nums[0] + 1).fill(1);
  for (let i = 1; i < nums.length; i++) {
    const rise = Math.max(0, nums[i] - nums[i - 1]);
    let running = 0;
    const prefix = ways.map((w) => (running = (running + w) % MOD));
    const top = prefix.length - 1;
    ways = Array.from({ length: nums[i] + 1 }, (_, v) => (v >= rise ? prefix[Math.min(v - rise, top)] : 0));
  }
  return ways.reduce((a, b) => (a + b) % MOD, 0);
}

module.exports = { countOfPairs };
