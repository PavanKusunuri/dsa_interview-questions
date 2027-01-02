function dominantIndices(nums) {
  let total = 0;
  let found = 0;
  for (let count = 0; count < nums.length; count++) {
    const x = nums[nums.length - 1 - count];
    if (count && x * count > total) found++;
    total += x;
  }
  return found;
}

module.exports = { dominantIndices };
