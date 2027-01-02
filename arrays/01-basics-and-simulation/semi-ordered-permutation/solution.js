function semiOrderedPermutation(nums) {
  const n = nums.length;
  const first = nums.indexOf(1);
  const last = nums.indexOf(n);
  return first + (n - 1 - last) - (first > last ? 1 : 0);
}

module.exports = { semiOrderedPermutation };
