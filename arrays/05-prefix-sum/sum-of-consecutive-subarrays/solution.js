function getSum(nums) {
  const MOD = 1000000007;
  let total = nums.reduce((a, b) => (a + b) % MOD, 0);
  for (const step of [1, -1]) {
    let count = 0;
    let running = 0;
    for (let i = 1; i < nums.length; i++) {
      if (nums[i] - nums[i - 1] !== step) {
        count = 0;
        running = 0;
        continue;
      }
      count++;
      running = (running + nums[i - 1] + nums[i] * count) % MOD;
      total = (total + running) % MOD;
    }
  }
  return total;
}

module.exports = { getSum };
