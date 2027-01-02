const gcd = (a, b) => (b ? gcd(b, a % b) : a);
function minimumSplits(nums) {
  let parts = 1;
  let current = 0;
  for (const x of nums) {
    current = gcd(current, x);
    if (current === 1) {
      parts++;
      current = x;
    }
  }
  return parts;
}

module.exports = { minimumSplits };
