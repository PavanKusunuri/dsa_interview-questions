function arraySign(nums) {
  if (nums.includes(0)) return 0;
  return nums.filter((x) => x < 0).length % 2 ? -1 : 1;
}

module.exports = { arraySign };
