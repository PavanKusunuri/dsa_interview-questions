function countSubarrays(nums) {
  let total = 0;
  for (let i = 2; i < nums.length; i++) if (2 * (nums[i - 2] + nums[i]) === nums[i - 1]) total++;
  return total;
}

module.exports = { countSubarrays };
