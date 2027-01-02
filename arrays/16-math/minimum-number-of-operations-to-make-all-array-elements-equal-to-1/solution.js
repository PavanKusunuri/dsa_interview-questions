const gcd = (a, b) => (b ? gcd(b, a % b) : a);
function minOperations(nums) {
  const n = nums.length;
  const ones = nums.filter((x) => x === 1).length;
  if (ones) return n - ones;
  let shortest = Infinity;
  for (let i = 0; i < n; i++) {
    let g = 0;
    for (let j = i; j < n; j++) {
      g = gcd(g, nums[j]);
      if (g === 1) {
        shortest = Math.min(shortest, j - i);
        break;
      }
    }
  }
  return shortest === Infinity ? -1 : shortest + n - 1;
}

module.exports = { minOperations };
