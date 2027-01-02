function smallestEqual(nums) {
  return nums.findIndex((x, i) => i % 10 === x);
}

module.exports = { smallestEqual };
