const gcd = (a, b) => (b ? gcd(b, a % b) : a);
function isGoodArray(nums) {
  return nums.reduce((a, b) => gcd(a, b)) === 1;
}

module.exports = { isGoodArray };
