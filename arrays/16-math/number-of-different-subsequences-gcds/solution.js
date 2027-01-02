const gcd = (a, b) => (b ? gcd(b, a % b) : a);
function countDifferentSubsequenceGCDs(nums) {
  const top = nums.reduce((a, b) => Math.max(a, b), 0);
  const present = new Uint8Array(top + 1);
  for (const x of nums) present[x] = 1;
  let count = 0;
  for (let g = 1; g <= top; g++) {
    let common = 0;
    for (let multiple = g; multiple <= top; multiple += g) {
      if (!present[multiple]) continue;
      common = gcd(common, multiple);
      if (common === g) {
        count++;
        break;
      }
    }
  }
  return count;
}

module.exports = { countDifferentSubsequenceGCDs };
