const gcd = (a, b) => (b ? gcd(b, a % b) : a);
function maxLength(nums) {
  let best = 0;
  for (let i = 0; i < nums.length; i++) {
    let product = 1;
    let low = 0;
    let high = 1;
    for (let j = i; j < nums.length; j++) {
      product *= nums[j];
      low = gcd(low, nums[j]);
      high = (high / gcd(high, nums[j])) * nums[j];
      if (product > 25200) break;
      if (product === low * high) best = Math.max(best, j - i + 1);
    }
  }
  return best;
}

module.exports = { maxLength };
