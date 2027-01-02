const gcd = (a, b) => (b ? gcd(b, a % b) : a);
function subarrayLCM(nums, k) {
  let total = 0;
  for (let i = 0; i < nums.length; i++) {
    let multiple = 1;
    for (let j = i; j < nums.length; j++) {
      multiple = (multiple / gcd(multiple, nums[j])) * nums[j];
      if (k % multiple) break;
      if (multiple === k) total++;
    }
  }
  return total;
}

module.exports = { subarrayLCM };
