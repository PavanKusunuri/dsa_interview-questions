const gcd = (a, b) => (b ? gcd(b, a % b) : a);
function gcdSum(nums) {
  let top = 0;
  const found = nums.map((x) => {
    top = Math.max(top, x);
    return gcd(x, top);
  });
  found.sort((a, b) => a - b);
  let total = 0;
  for (let i = 0; i < Math.floor(found.length / 2); i++) total += gcd(found[i], found[found.length - 1 - i]);
  return total;
}

module.exports = { gcdSum };
