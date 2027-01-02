function canAliceWin(nums) {
  return nums.reduce((total, x) => total + (x < 10 ? x : -x), 0) !== 0;
}

module.exports = { canAliceWin };
