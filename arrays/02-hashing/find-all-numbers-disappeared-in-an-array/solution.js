function findDisappearedNumbers(nums) {
  for (const x of nums) {
    const i = Math.abs(x) - 1;
    nums[i] = -Math.abs(nums[i]);
  }
  return nums.flatMap((x, i) => (x > 0 ? [i + 1] : []));
}

module.exports = { findDisappearedNumbers };
