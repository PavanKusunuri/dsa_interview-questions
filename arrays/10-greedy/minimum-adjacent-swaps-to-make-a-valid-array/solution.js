function minimumSwaps(nums) {
  let low = 0;
  let high = 0;
  nums.forEach((x, i) => {
    if (x < nums[low]) low = i;
    if (x >= nums[high]) high = i;
  });
  if (low === high) return 0;
  return low + nums.length - 1 - high - (low > high ? 1 : 0);
}

module.exports = { minimumSwaps };
