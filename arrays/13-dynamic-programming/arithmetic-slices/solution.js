function numberOfArithmeticSlices(nums) {
  let total = 0;
  let run = 0;
  for (let i = 2; i < nums.length; i++) {
    run = nums[i] - nums[i - 1] === nums[i - 1] - nums[i - 2] ? run + 1 : 0;
    total += run;
  }
  return total;
}

module.exports = { numberOfArithmeticSlices };
