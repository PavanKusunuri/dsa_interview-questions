function minimumOperations(nums) {
  let left = 0;
  let right = nums.length - 1;
  let a = nums[left];
  let b = nums[right];
  let merges = 0;
  while (left < right) {
    if (a === b) {
      a = nums[++left];
      b = nums[--right];
    } else if (a < b) {
      a += nums[++left];
      merges++;
    } else {
      b += nums[--right];
      merges++;
    }
  }
  return merges;
}

module.exports = { minimumOperations };
