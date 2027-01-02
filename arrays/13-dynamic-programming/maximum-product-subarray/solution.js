function maxProduct(nums) {
  let [best, high, low] = [nums[0], nums[0], nums[0]];
  for (let i = 1; i < nums.length; i++) {
    const x = nums[i];
    [high, low] = [Math.max(x, high * x, low * x), Math.min(x, high * x, low * x)];
    best = Math.max(best, high);
  }
  return best + 0;
}

module.exports = { maxProduct };
