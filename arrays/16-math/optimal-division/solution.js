function optimalDivision(nums) {
  if (nums.length < 3) return nums.join('/');
  return `${nums[0]}/(${nums.slice(1).join('/')})`;
}

module.exports = { optimalDivision };
