function minimumReplacement(nums) {
  let limit = nums[nums.length - 1];
  let operations = 0;
  for (let i = nums.length - 2; i >= 0; i--) {
    const parts = Math.ceil(nums[i] / limit);
    operations += parts - 1;
    limit = Math.floor(nums[i] / parts);
  }
  return operations;
}

module.exports = { minimumReplacement };
