function minimumDeletions(nums) {
  let low = 0;
  let high = 0;
  nums.forEach((x, i) => {
    if (x < nums[low]) low = i;
    if (x > nums[high]) high = i;
  });
  const [i, j] = low < high ? [low, high] : [high, low];
  return Math.min(j + 1, nums.length - i, i + 1 + nums.length - j);
}

module.exports = { minimumDeletions };
