const gcd = (a, b) => (b ? gcd(b, a % b) : a);
function findGCD(nums) {
  return gcd(Math.min(...nums), Math.max(...nums));
}

module.exports = { findGCD };
