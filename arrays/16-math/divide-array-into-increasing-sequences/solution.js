function canDivideIntoSubsequences(nums, k) {
  let run = 0;
  let longest = 0;
  nums.forEach((x, i) => {
    run = x === nums[i - 1] ? run + 1 : 1;
    longest = Math.max(longest, run);
  });
  return longest * k <= nums.length;
}

module.exports = { canDivideIntoSubsequences };
