function countSubarrays(nums) {
  let total = 0;
  let run = 0;
  nums.forEach((x, i) => {
    run = i && nums[i - 1] < x ? run + 1 : 1;
    total += run;
  });
  return total;
}

module.exports = { countSubarrays };
