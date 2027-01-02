function missingInteger(nums) {
  let total = nums[0];
  for (let i = 1; i < nums.length && nums[i] === nums[i - 1] + 1; i++) total += nums[i];
  const have = new Set(nums);
  while (have.has(total)) total++;
  return total;
}

module.exports = { missingInteger };
