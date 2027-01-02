function maxStrength(nums) {
  let high = nums[0];
  let low = nums[0];
  for (const x of nums.slice(1)) {
    const options = [high, low, x, high * x, low * x];
    high = Math.max(...options);
    low = Math.min(...options);
  }
  return high;
}

module.exports = { maxStrength };
