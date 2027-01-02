function sortArray(nums) {
  const sift = (i, size) => {
    while (2 * i + 1 < size) {
      let child = 2 * i + 1;
      if (child + 1 < size && nums[child + 1] > nums[child]) child++;
      if (nums[i] >= nums[child]) return;
      [nums[i], nums[child]] = [nums[child], nums[i]];
      i = child;
    }
  };
  for (let i = (nums.length >> 1) - 1; i >= 0; i--) sift(i, nums.length);
  for (let end = nums.length - 1; end > 0; end--) {
    [nums[0], nums[end]] = [nums[end], nums[0]];
    sift(0, end);
  }
  return nums;
}

module.exports = { sortArray };
