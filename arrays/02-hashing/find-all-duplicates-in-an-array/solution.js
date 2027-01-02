function findDuplicates(nums) {
  const result = [];
  for (const x of nums) {
    const i = Math.abs(x) - 1;
    if (nums[i] < 0) result.push(i + 1);
    nums[i] = -nums[i];
  }
  return result;
}

module.exports = { findDuplicates };
