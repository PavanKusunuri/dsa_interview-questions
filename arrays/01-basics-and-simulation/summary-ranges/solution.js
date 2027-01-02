function summaryRanges(nums) {
  const result = [];
  for (let i = 0, j = 0; i < nums.length; i = ++j) {
    while (j + 1 < nums.length && nums[j + 1] === nums[j] + 1) j++;
    result.push(i === j ? `${nums[i]}` : `${nums[i]}->${nums[j]}`);
  }
  return result;
}

module.exports = { summaryRanges };
