function findIndices(nums, indexDifference, valueDifference) {
  let low = 0;
  let high = 0;
  for (let j = indexDifference; j < nums.length; j++) {
    const i = j - indexDifference;
    if (nums[i] < nums[low]) low = i;
    if (nums[i] > nums[high]) high = i;
    if (nums[j] - nums[low] >= valueDifference) return [low, j];
    if (nums[high] - nums[j] >= valueDifference) return [high, j];
  }
  return [-1, -1];
}

module.exports = { findIndices };
