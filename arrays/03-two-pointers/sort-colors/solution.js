function sortColors(nums) {
  let low = 0;
  let i = 0;
  let high = nums.length - 1;
  while (i <= high) {
    if (nums[i] === 0) {
      [nums[low], nums[i]] = [nums[i], nums[low]];
      low++;
      i++;
    } else if (nums[i] === 2) {
      [nums[high], nums[i]] = [nums[i], nums[high]];
      high--;
    } else i++;
  }
}

module.exports = { sortColors };
