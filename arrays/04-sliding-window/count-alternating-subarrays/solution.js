function countAlternatingSubarrays(nums) {
  let total = 0;
  let run = 0;
  nums.forEach((x, i) => {
    run = i && x !== nums[i - 1] ? run + 1 : 1;
    total += run;
  });
  return total;
}

module.exports = { countAlternatingSubarrays };
