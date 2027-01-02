function xorGame(nums) {
  return nums.reduce((a, b) => a ^ b, 0) === 0 || nums.length % 2 === 0;
}

module.exports = { xorGame };
