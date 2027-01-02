function smallestBalancedIndex(nums) {
  let left = nums.reduce((a, b) => a + b, 0);
  let product = 1;
  let best = -1;
  for (let i = nums.length - 1; i >= 0 && product <= 1e14; i--) {
    left -= nums[i];
    if (left === product) best = i;
    product *= nums[i];
  }
  return best;
}

module.exports = { smallestBalancedIndex };
