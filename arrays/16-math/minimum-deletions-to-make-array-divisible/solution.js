const gcd = (a, b) => (b ? gcd(b, a % b) : a);
function minOperations(nums, numsDivide) {
  const common = numsDivide.reduce((a, b) => gcd(a, b));
  return [...nums].sort((a, b) => a - b).findIndex((x) => common % x === 0);
}

module.exports = { minOperations };
