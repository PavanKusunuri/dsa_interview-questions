const gcd = (a, b) => (b ? gcd(b, a % b) : a);
function subarrayGCD(nums, k) {
  let total = 0;
  for (let i = 0; i < nums.length; i++) {
    let g = 0;
    for (let j = i; j < nums.length; j++) {
      g = gcd(g, nums[j]);
      if (g % k) break;
      if (g === k) total++;
    }
  }
  return total;
}

module.exports = { subarrayGCD };
