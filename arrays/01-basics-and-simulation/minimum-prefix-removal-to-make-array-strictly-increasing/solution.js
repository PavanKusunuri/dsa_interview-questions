function minimumPrefixLength(nums) {
  let i = nums.length - 1;
  while (i && nums[i - 1] < nums[i]) i--;
  return i;
}

module.exports = { minimumPrefixLength };
